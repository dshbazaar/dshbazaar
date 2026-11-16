#!/usr/bin/env node
/**
 * Inspect the catalog and report which detail pages the current indexing policy would
 * keep out of search. This is a read-only audit: it never edits the catalog or `public/`.
 *
 * Usage:
 *   node scripts/seo-audit.mjs
 *   node scripts/seo-audit.mjs --json   # also write data/seo-audit.json
 *   node scripts/seo-audit.mjs --csv    # also write data/seo-audit.csv
 *
 * Run it against a build copy (`data/catalog.build.json`) when you need README lengths;
 * `public/api/catalog.json` does not carry README text.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_POLICY } from '../config/seo-policy.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const CJK = /[\u3400-\u9fff]/gu;

const cjkRatio = (text) => {
  const value = String(text ?? '');
  return (value.match(CJK)?.length ?? 0) / Math.max(1, value.length);
};

const textOf = (value, lang = 'en') => {
  if (typeof value === 'string') return value;
  if (value !== null && typeof value === 'object') return value[lang] ?? value.en ?? value.zh ?? '';
  return '';
};

function shouldNoindex(plugin, lang) {
  if (SEO_POLICY.noindexRetained && plugin.retained === true) return { noindex: true, reason: 'retained' };
  if (lang === 'en' && SEO_POLICY.noindexMostlyChineseEnglishPages) {
    const content = `${textOf(plugin.description, lang)} ${plugin.readme ?? ''}`;
    if (content.length >= SEO_POLICY.minContentChars && cjkRatio(content) >= SEO_POLICY.cjkThreshold) {
      return { noindex: true, reason: 'english-mostly-chinese' };
    }
  }
  return { noindex: false, reason: '' };
}

async function loadCatalog() {
  const candidates = [resolve(ROOT, 'data/catalog.build.json'), resolve(ROOT, 'public/api/catalog.json')];
  for (const path of candidates) {
    try {
      const catalog = JSON.parse(await readFile(path, 'utf8'));
      if (Array.isArray(catalog.plugins)) return { path, catalog };
    } catch {
      // try the next source
    }
  }
  throw new Error('no catalog found; run the catalog build first');
}

const { path, catalog } = await loadCatalog();
const plugins = catalog.plugins;
const retained = Array.isArray(catalog.retained) ? catalog.retained : [];
const all = [...plugins.map((plugin) => ({ ...plugin, retained: false })), ...retained.map((plugin) => ({ ...plugin, retained: true }))];

const rows = [];
for (const plugin of all) {
  for (const lang of ['zh', 'en']) {
    const decision = shouldNoindex(plugin, lang);
    const description = textOf(plugin.description, lang);
    rows.push({
      repo: plugin.repoUrl?.replace(/^https:\/\/github\.com\//u, '') ?? plugin.name,
      name: plugin.name,
      lang,
      stars: plugin.stars ?? 0,
      retained: plugin.retained === true,
      noindex: decision.noindex,
      reason: decision.reason,
      descriptionChars: description.length,
      readmeChars: plugin.readme?.length ?? 0,
      readmeCjkRatio: Number(cjkRatio(plugin.readme).toFixed(3)),
    });
  }
}

const byReason = (reason) => rows.filter((row) => row.reason === reason).length;
const missingReadme = all.filter((plugin) => !plugin.readme).length;
const shortDescription = all.filter((plugin) => textOf(plugin.description, 'zh').length < 40).length;
const englishCandidates = rows
  .filter((row) => row.reason === 'english-mostly-chinese')
  .sort((left, right) => right.readmeChars - left.readmeChars)
  .slice(0, 12);

console.log(`SEO audit · ${path}`);
console.log(`  sample ${plugins.length} · retained ${retained.length} · without README ${missingReadme} · description < 40 chars ${shortDescription}`);
console.log(`  policy: retained=${SEO_POLICY.noindexRetained ? 'noindex' : 'index'} · mostly-Chinese English=${SEO_POLICY.noindexMostlyChineseEnglishPages ? 'noindex' : 'index'} (threshold ${SEO_POLICY.cjkThreshold})`);
console.log(`  noindex rows: ${rows.filter((row) => row.noindex).length} (retained ${byReason('retained')}, english-mostly-chinese ${byReason('english-mostly-chinese')})`);
if (englishCandidates.length > 0) {
  console.log('  largest English pages with mostly Chinese content:');
  for (const row of englishCandidates) {
    console.log(`    ${row.repo} · ${row.stars}★ · readme ${row.readmeChars} chars · CJK ${row.readmeCjkRatio}`);
  }
}

if (args.has('--json') || args.has('--csv')) {
  await mkdir(resolve(ROOT, 'data'), { recursive: true });
}
if (args.has('--json')) {
  const summary = {
    generatedAt: new Date().toISOString(),
    source: path,
    counts: {
      sample: plugins.length,
      retained: retained.length,
      noindex: rows.filter((row) => row.noindex).length,
      retainedNoindex: byReason('retained'),
      englishMostlyChinese: byReason('english-mostly-chinese'),
      missingReadme,
      shortDescription,
    },
    rows,
  };
  await writeFile(resolve(ROOT, 'data/seo-audit.json'), `${JSON.stringify(summary, null, 2)}\n`);
  console.log('  wrote data/seo-audit.json');
}
if (args.has('--csv')) {
  const header = ['repo', 'name', 'lang', 'stars', 'retained', 'noindex', 'reason', 'descriptionChars', 'readmeChars', 'readmeCjkRatio'];
  const csv = [header.join(','), ...rows.map((row) => header.map((key) => {
    const value = String(row[key] ?? '');
    return /[",\n]/u.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
  }).join(','))].join('\n');
  await writeFile(resolve(ROOT, 'data/seo-audit.csv'), `${csv}\n`);
  console.log('  wrote data/seo-audit.csv');
}
