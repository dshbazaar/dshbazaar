#!/usr/bin/env node
/**
 * Render the static catalog site from `public/api/catalog.json`.
 *
 * Emits both languages under /zh and /en, with canonical + hreflang + Open Graph on
 * every page, JSON-LD (WebSite, ItemList, BreadcrumbList, SoftwareApplication, Article),
 * paginated lists, plugin detail pages that carry the repository README, hand-written
 * guides, and three sitemaps with hreflang alternates and lastmod.
 */
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, categoryById } from '../config/categories.mjs';
import { SEO_POLICY } from '../config/seo-policy.mjs';
import { GUIDES } from '../site/guides.mjs';
import { CATEGORY_GUIDES } from '../site/category-guides.mjs';
import { EDITORIAL } from '../site/editorial.mjs';
import { REDIRECTS, normalizeRepoSlug } from '../config/redirects.mjs';
import { LANGS, t, format } from '../site/i18n.mjs';
import {
  breadcrumbs,
  card,
  escapeHtml,
  fmtDate,
  fmtNumber,
  localized,
  page,
  pagination,
  pluginPath,
  repoSlug,
  searchForm,
  stat,
  summarize,
} from '../site/layout.mjs';
import {
  HTML_LANG,
  SITE_NAME_EN,
  SITE_NAME_ZH,
  alternates,
  breadcrumbJsonLd,
  head,
  softwareJsonLd,
  techArticleJsonLd,
  websiteJsonLd,
} from '../site/seo.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'public');
const SITE_URL = (process.env.DSH_MARKET_SITE_URL?.trim() || 'https://dshbazaar.io').replace(/\/+$/u, '');
const PAGE_SIZE = 48;

/** The command that installs this market plugin into DSH; the package lives in a repository subdirectory. */
const INSTALL_COMMAND =
  "dsh plugin --profile web add 'git+https://github.com/dshbazaar/dshbazaar.git#main&path:/packages/dsh-bazaar'";

const write = async (path, contents) => {
  const target = resolve(OUT, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents);
};

const sortedByStars = (plugins) => [...plugins].sort((left, right) => right.stars - left.stars);
const pageCount = (total) => Math.max(1, Math.ceil(total / PAGE_SIZE));

/** A URL-safe topic slug. */
const tagSlug = (topic) => String(topic).toLowerCase().replace(/[^a-z0-9]+/gu, '-').replace(/^-+|-+$/gu, '');

/** Topics broad enough that a page for them would say nothing. */
const GENERIC_TAGS = new Set(['dsh', 'dsh-plugin', 'plugin', 'plugins', 'deepseek', 'harness']);

/** Topics with enough members to deserve their own page. */
function buildTags(plugins) {
  const map = new Map();
  for (const plugin of plugins) {
    for (const topic of plugin.topics ?? []) {
      const slug = tagSlug(topic);
      if (slug.length < 2 || slug.length > 40 || GENERIC_TAGS.has(slug)) continue;
      const entry = map.get(slug) ?? { slug, label: String(topic), plugins: [] };
      entry.plugins.push(plugin);
      map.set(slug, entry);
    }
  }
  return [...map.values()]
    .filter((entry) => entry.plugins.length >= 3)
    .sort((left, right) => right.plugins.length - left.plugins.length)
    .slice(0, 150);
}

/** A stable, readable id for a README heading, so deep links from the repository still work. */
function headingId(text, used) {
  const base = String(text)
    .replace(/\[([^\]]+)\]\([^)]*\)/gu, '$1')
    .replace(/[`*_~]/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/gu, '')
    .slice(0, 80) || 'section';
  let id = base;
  let suffix = 2;
  while (used.has(id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }
  used.add(id);
  return id;
}

/** Render the stored repository Markdown: headings, links, lists, quotes, tables, code fences, paragraphs. */
function renderMarkdown(markdown) {
  const inline = (text) => {
    const codes = [];
    let value = escapeHtml(text).replace(/`([^`]+)`/gu, (match, code) => {
      codes.push(`<code>${code}</code>`);
      return `\u0000${codes.length - 1}\u0000`;
    });
    value = value.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*|#[^\s)]+)\)/gu,
      (match, label, href) => {
        const external = /^https?:/u.test(href);
        const attrs = external ? ' rel="nofollow noopener ugc" target="_blank"' : '';
        return `<a href="${href}"${attrs}>${label}</a>`;
      },
    );
    value = value
      .replace(/\*\*([^*]+)\*\*/gu, '<strong>$1</strong>')
      .replace(/__([^_]+)__/gu, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*(?!\*)/gu, '$1<em>$2</em>')
      .replace(/\u0000(\d+)\u0000/gu, (match, index) => codes[Number(index)]);
    return value;
  };

  const lines = String(markdown ?? '').replace(/\r\n?/gu, '\n').split('\n');
  const out = [];
  const usedIds = new Set();
  let paragraph = [];
  let list = null;
  let quote = [];
  let inCode = false;

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      out.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list !== null) {
      out.push(`<${list.type}>${list.items.join('')}</${list.type}>`);
      list = null;
    }
  };
  const flushQuote = () => {
    if (quote.length > 0) {
      out.push(`<blockquote><p>${inline(quote.join(' '))}</p></blockquote>`);
      quote = [];
    }
  };
  const flush = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  const isTableSeparator = (line) => /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/u.test(line);
  const tableCells = (line) => line.trim().replace(/^\|/u, '').replace(/\|$/u, '').split('|').map((cell) => cell.trim());

  for (let index = 0; index < lines.length; index += 1) {
    const raw = lines[index];
    const line = raw.trimEnd();

    if (inCode) {
      if (/^\s*```/u.test(line)) {
        out.push('</pre>');
        inCode = false;
      } else {
        out.push(escapeHtml(raw));
      }
      continue;
    }

    if (/^\s*```/u.test(line)) {
      flush();
      out.push('<pre class="code">');
      inCode = true;
      continue;
    }

    const heading = /^(#{1,4})\s+(.*)$/u.exec(line);
    if (heading !== null) {
      flush();
      const level = Math.min(heading[1].length + 1, 4);
      out.push(`<h${level} id="${headingId(heading[2], usedIds)}">${inline(heading[2])}</h${level}>`);
      continue;
    }

    const quoteMatch = /^\s*>\s?(.*)$/u.exec(line);
    if (quoteMatch !== null) {
      flushParagraph();
      flushList();
      quote.push(quoteMatch[1]);
      continue;
    }
    flushQuote();

    if (line.includes('|')) {
      let end = index;
      while (end < lines.length && lines[end].trim() !== '' && lines[end].includes('|')) end += 1;
      if (end - index >= 2 && isTableSeparator(lines[index + 1])) {
        flush();
        const header = tableCells(lines[index]);
        const rows = lines.slice(index + 2, end).map(tableCells);
        out.push(`<div class="table-wrap"><table>
<thead><tr>${header.map((cell) => `<th>${inline(cell)}</th>`).join('')}</tr></thead>
${rows.length === 0 ? '' : `<tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`).join('')}</tbody>`}
</table></div>`);
        index = end - 1;
        continue;
      }
    }

    if (/^\s*([-*_])\s*(?:\1\s*){2,}$/u.test(line)) {
      flush();
      out.push('<hr>');
      continue;
    }

    const unordered = /^\s*[-*+]\s+(.*)$/u.exec(line);
    const ordered = /^\s*\d+[.)]\s+(.*)$/u.exec(line);
    if (unordered !== null || ordered !== null) {
      flushParagraph();
      flushQuote();
      const type = ordered === null ? 'ul' : 'ol';
      if (list !== null && list.type !== type) flushList();
      list ??= { type, items: [] };
      list.items.push(`<li>${inline((ordered ?? unordered)[1])}</li>`);
      continue;
    }

    if (line.trim() === '') {
      flush();
      continue;
    }

    flushList();
    flushQuote();
    paragraph.push(line.trim());
  }

  if (inCode) out.push('</pre>');
  flush();
  return out.slice(0, 80).join('\n');
}
const listRoute = (base, n) => (n === 1 ? base : `${base}${n}/`);
const absolute = (lang, route) => `${SITE_URL}/${lang}/${route}`;

/** Date the hand-written pages last changed. Update it when about/submit copy changes. */
const EDITORIAL_UPDATED = '2026-11-15';
const CJK = /[\u3400-\u9fff]/u;
const CJK_GLOBAL = /[\u3400-\u9fff]/gu;

/** Mark Chinese body copy on an English page so the language signal stays honest. */
const contentLangAttr = (text, lang) => (lang === 'en' && CJK.test(String(text ?? '')) ? ' lang="zh-CN"' : '');

const cjkRatio = (text) => {
  const value = String(text ?? '');
  const han = value.match(CJK_GLOBAL)?.length ?? 0;
  return han / Math.max(1, value.length);
};

/**
 * Pages kept for old links or mainly written in Chinese on the English side should not
 * compete in search results; they remain readable and keep `follow` for their links.
 */
function shouldNoindex(plugin, lang) {
  if (SEO_POLICY.noindexRetained && plugin.retained === true) return true;
  if (lang === 'en' && SEO_POLICY.noindexMostlyChineseEnglishPages) {
    const content = `${localized(plugin.description, 'en')} ${plugin.readme ?? ''}`;
    return content.length >= SEO_POLICY.minContentChars && cjkRatio(content) >= SEO_POLICY.cjkThreshold;
  }
  return false;
}

/** Small tag pages are navigation, not landing pages; keep them for users, out of the index. */
const shouldIndexTag = (tag) => tag.plugins.length >= SEO_POLICY.tagIndexMin;

const topTitles = (plugins, lang, count = 3) =>
  plugins.slice(0, count).map((plugin) => localized(plugin.title, lang)).filter(Boolean).join(lang === 'zh' ? '、' : ', ');

/** Chinese characters are wider; keep Chinese descriptions near the ~90-character display limit. */
const metaLimit = (lang) => (lang === 'zh' ? 90 : 155);

function truncateMeta(text, max = 155) {
  const value = String(text ?? '').replace(/\s+/gu, ' ').trim();
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const stop = Math.max(
    cut.lastIndexOf('。'),
    cut.lastIndexOf('；'),
    cut.lastIndexOf('，'),
    cut.lastIndexOf('. '),
    cut.lastIndexOf('; '),
    cut.lastIndexOf(', '),
  );
  return `${(stop > max * 0.55 ? cut.slice(0, stop) : cut).trim()}…`;
}

function listMetaDescription({ lang, category, pool, total, pageNumber }) {
  const names = topTitles(pool, lang, 3);
  const lead = category === null
    ? (lang === 'zh' ? '全部' : 'All')
    : localized(category.title, lang);
  const separator = category === null ? ' ' : (lang === 'zh' ? '：' : ': ');
  const page = pageNumber > 1 ? (lang === 'zh' ? `（第 ${pageNumber} 页）` : `, page ${pageNumber}`) : '';
  const include = names === '' ? '' : (lang === 'zh' ? `包括 ${names} 等。` : `Including ${names}. `);
  return lang === 'zh'
    ? truncateMeta(`${lead}${separator}${total} 个 DeepSeek Harness 插件${page}，${include}按 Star、最近更新或名称排序。`, metaLimit(lang))
    : truncateMeta(`${lead}${separator}${total} DeepSeek Harness plugins${page}. ${include}Sort by stars, recency or name; install commands, DSH compatibility and repository details.`, metaLimit(lang));
}

function detailMetaDescription(plugin, lang) {
  const title = localized(plugin.title, lang);
  const author = plugin.author ?? (lang === 'zh' ? '未知作者' : 'unknown author');
  const category = localized(categoryById(plugin.category).title, lang);
  const desc = summarize(plugin.description, lang, 100);
  const spacer = lang === 'zh' && /[。！？…]$/u.test(desc) ? '' : ' ';
  const lead = desc === '' ? '' : `${desc}${spacer}`;
  return lang === 'zh'
    ? truncateMeta(`${lead}${title}是 ${author} 开发的 DeepSeek Harness 插件，归入「${category}」；查看安装命令与兼容版本。`, metaLimit(lang))
    : truncateMeta(`${lead}${title} is a DeepSeek Harness plugin by ${author} in the ${category} category; install command, compatibility and comparisons.`, metaLimit(lang));
}

function tagMetaDescription(tag, plugins, lang, pageNumber) {
  const names = topTitles(plugins, lang, 3);
  const page = pageNumber > 1 ? (lang === 'zh' ? `（第 ${pageNumber} 页）` : `, page ${pageNumber}`) : '';
  return lang === 'zh'
    ? truncateMeta(`#${tag.label} 话题下共 ${tag.plugins.length} 个 DeepSeek Harness 插件${page}，包括 ${names} 等。按 Star 排序，附安装命令与兼容版本。`, metaLimit(lang))
    : truncateMeta(`#${tag.label} collects ${tag.plugins.length} DeepSeek Harness plugins${page}, including ${names}. Sorted by stars, with install commands and compatibility details.`, metaLimit(lang));
}

/**
 * Hand-written selection advice and FAQ for one category, rendered under its grid on
 * page 1 only. Sourced from `site/category-guides.mjs`; a category without copy simply
 * renders no block instead of falling back to generic filler.
 */
function categoryGuideBlock(category, lang) {
  const guide = CATEGORY_GUIDES[category.id];
  if (guide === undefined) return '';
  const s = t(lang);
  const choose = guide.choose?.[lang] ?? guide.choose?.en ?? [];
  const faq = guide.faq?.[lang] ?? guide.faq?.en ?? [];
  if (choose.length === 0 && faq.length === 0) return '';
  // Guide copy is hand-written prose; the only markup it carries is `inline code`.
  const inline = (text) => escapeHtml(text).replace(/`([^`]+)`/gu, '<code>$1</code>');
  const chooseHtml = choose.length === 0 ? '' : `<h2>${escapeHtml(s.catChooseTitle)}</h2>
    <ol>
${choose.map((item) => `      <li>${inline(item)}</li>`).join('\n')}
    </ol>`;
  const faqHtml = faq.length === 0 ? '' : `<h2>${escapeHtml(s.catFaqTitle)}</h2>
${faq.map((entry) => `    <h3>${inline(entry.q)}</h3>
    <p>${inline(entry.a)}</p>`).join('\n')}`;
  return `
  <div class="prose cat-guide" style="max-width:74ch;margin-top:44px">
    ${chooseHtml}
    ${faqHtml}
  </div>`;
}

function categoryCards(plugins, lang) {
  return CATEGORIES.map((category) => {
    const count = plugins.filter((plugin) => plugin.category === category.id).length;
    return `<a class="cat" href="/${lang}/c/${category.id}/">
  <div class="name">${escapeHtml(localized(category.title, lang))}</div>
  <div class="blurb">${escapeHtml(localized(category.blurb, lang))}</div>
  <div class="count">${count} ${lang === 'zh' ? '个插件' : count === 1 ? 'plugin' : 'plugins'}</div>
</a>`;
  }).join('\n');
}

function listCards(plugins, lang) {
  return plugins.map((plugin) => {
    const desc = summarize(plugin.description, lang);
    const search = [
      localized(plugin.title, lang),
      localized(plugin.description, lang),
      plugin.name,
      repoSlug(plugin),
      ...(plugin.topics ?? []),
    ].join(' ').toLowerCase();
    return card(plugin, lang, desc).replace(
      '<a class="card"',
      `<a class="card" data-card data-verified="${plugin.verified}" data-stars="${plugin.stars}" data-updated="${Date.parse(plugin.updatedAt ?? '') || 0}" data-name="${escapeHtml(localized(plugin.title, lang))}" data-search="${escapeHtml(search)}"`,
    );
  }).join('\n');
}

function listBody(plugins, lang, { category = null, pageNumber = 1, totalPages = 1, basePath, total = plugins.length }) {
  const s = t(lang);
  const heading = category === null
    ? (lang === 'zh' ? `全部 ${total} 个 DeepSeek Harness 插件` : `All ${total} DeepSeek Harness plugins`)
    : (lang === 'zh' ? `${localized(category.title, lang)}：${total} 个 DSH 插件` : `${localized(category.title, lang)}: ${total} DSH plugins`);
  const intro = category !== null && pageNumber === 1 && category.intro !== undefined
    ? `<p class="list-intro">${escapeHtml(localized(category.intro, lang))}</p>`
    : '';

  const chips = [
    `<a class="chip${category === null ? ' active' : ''}" href="/${lang}/plugins/">${escapeHtml(s.allCategories)}</a>`,
    ...CATEGORIES.map((entry) => {
      const active = category?.id === entry.id ? ' active' : '';
      return `<a class="chip${active}" href="/${lang}/c/${entry.id}/">${escapeHtml(localized(entry.title, lang))}</a>`;
    }),
  ].join('\n');

  return `
<div class="wrap" style="padding:44px 0 60px">
  ${breadcrumbs(category === null
    ? [{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.pluginsTitle, href: `/${lang}/plugins/` }]
    : [{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.pluginsTitle, href: `/${lang}/plugins/` }, { name: localized(category.title, lang), href: `/${lang}/c/${category.id}/` }])}
  <div class="section-head"><div><h1 class="page-title">${escapeHtml(heading)}</h1>${intro}<p>${escapeHtml(s.pluginsBody)}</p></div>
  <div style="color:var(--muted);font:500 13px var(--mono)"><span data-count>${plugins.length}</span> ${lang === 'zh' ? '个结果' : 'results'}</div></div>
  <div class="chips">
${chips}
  </div>
  <div class="filters">
    <input type="search" data-search placeholder="${escapeHtml(s.searchPlaceholder)}" aria-label="${escapeHtml(s.searchPlaceholder)}">
    <select data-sort aria-label="${escapeHtml(s.sortLabel)}">
      <option value="stars">${escapeHtml(s.sortStars)}</option>
      <option value="updated">${escapeHtml(s.sortUpdated)}</option>
      <option value="name">${escapeHtml(s.sortName)}</option>
    </select>
    <label><input type="checkbox" data-verified> ${escapeHtml(s.onlyVerified)}</label>
  </div>
  <div class="grid" data-grid>
${listCards(plugins, lang)}
  </div>
  <div class="empty" data-empty hidden>${escapeHtml(s.empty)}</div>
  ${pagination({ lang, basePath, page: pageNumber, total: totalPages, s })}
  ${category !== null && pageNumber === 1 ? categoryGuideBlock(category, lang) : ''}
  <p class="note" style="margin-top:26px">${escapeHtml(s.verifiedNote)}</p>
</div>`;
}

function listPage(catalog, lang, { category = null, pageNumber = 1 } = {}) {
  const s = t(lang);
  const pool = category === null
    ? sortedByStars(catalog.plugins)
    : sortedByStars(catalog.plugins.filter((plugin) => plugin.category === category.id));
  const totalPages = pageCount(pool.length);
  const current = Math.min(pageNumber, totalPages);
  const slice = pool.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const base = category === null ? `/${lang}/plugins/` : `/${lang}/c/${category.id}/`;
  const route = category === null ? listRoute('plugins/', current) : listRoute(`c/${category.id}/`, current);
  const pageSuffix = current > 1 ? (lang === 'zh' ? `（第 ${current} 页）` : ` - page ${current}`) : '';
  const title = category === null
    ? (lang === 'zh' ? `全部 ${pool.length} 个 DeepSeek Harness 插件${pageSuffix}` : `All ${pool.length} DeepSeek Harness plugins${pageSuffix}`)
    : (lang === 'zh' ? `${localized(category.title, lang)}：${pool.length} 个 DSH 插件${pageSuffix}` : `${localized(category.title, lang)}: ${pool.length} DSH plugins${pageSuffix}`);
  const description = listMetaDescription({ lang, category, pool, total: pool.length, pageNumber: current });
  const items = slice.map((plugin, index) => ({
    '@type': 'ListItem',
    position: (current - 1) * PAGE_SIZE + index + 1,
    name: localized(plugin.title, lang),
    url: absolute(lang, `p/${repoSlug(plugin)}/`),
  }));

  return page({
    lang,
    site: SITE_URL,
    route,
    title,
    description,
    body: listBody(slice, lang, { category, pageNumber: current, totalPages, basePath: base, total: pool.length }),
    active: 'plugins',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route,
      title,
      description,
      siteUrl: SITE_URL,
      type: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          inLanguage: HTML_LANG[lang],
          url: absolute(lang, route),
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: items.length,
            itemListOrder: 'https://schema.org/ItemListOrderDescending',
            itemListElement: items,
          },
        },
        breadcrumbJsonLd(category === null
          ? [{ name: s.brand, path: `/${lang}/` }, { name: s.pluginsTitle, path: `/${lang}/plugins/` }]
          : [{ name: s.brand, path: `/${lang}/` }, { name: s.pluginsTitle, path: `/${lang}/plugins/` }, { name: localized(category.title, lang), path: `/${lang}/c/${category.id}/` }], SITE_URL),
      ],
    }),
  });
}

function detailPage(catalog, plugin, lang, tagSlugs = new Set(), allPlugins = catalog.plugins) {
  const s = t(lang);
  const category = categoryById(plugin.category);
  const title = localized(plugin.title, lang);
  const author = plugin.author ?? (lang === 'zh' ? '未知作者' : 'unknown author');
  const description = detailMetaDescription(plugin, lang);
  // Long repository names get a shorter suffix so the title still fits before the site brand.
  const longName = title.length > 36;
  const suffix = longName
    ? (lang === 'zh' ? ' - DSH 插件' : ' - DSH plugin')
    : (lang === 'zh' ? ' - DeepSeek Harness 插件' : ' - DeepSeek Harness plugin');
  // Always include the author: repositories can share a name across owners, and the
  // author is what keeps those detail-page titles distinct.
  const pageTitle = `${title}${lang === 'zh' ? `（${author}）` : ` by ${author}`}${suffix}`;
  const route = `p/${repoSlug(plugin)}/`;
  const noindex = shouldNoindex(plugin, lang);
  const alternateLangs = LANGS.filter((code) => !shouldNoindex(plugin, code));
  const englishReference = noindex && lang === 'en' && plugin.retained !== true;
  const editorial = EDITORIAL[repoSlug(plugin)];
  const editorialText = editorial?.[lang] ?? editorial?.en;
  const modifiedAt = Date.parse(editorial?.updated ?? '') > Date.parse(plugin.updatedAt ?? '')
    ? editorial.updated
    : plugin.updatedAt;
  const editorialHtml = editorialText
    ? `<h2>${escapeHtml(s.editorialTitle)}</h2>
    <div class="editorial"${contentLangAttr(editorialText, lang)}>
      ${editorialText.split(/\n\n+/u).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n      ')}
      <p class="note">${escapeHtml(s.editorialNote)}</p>
    </div>`
    : '';
  const relatedPool = allPlugins
    .filter((candidate) => candidate.name !== plugin.name && candidate.category === plugin.category)
    .sort((left, right) => right.stars - left.stars)
    .slice(0, 6);
  const authorPool = plugin.author === undefined
    ? []
    : allPlugins
      .filter((candidate) => candidate.name !== plugin.name && candidate.author === plugin.author)
      .sort((left, right) => right.stars - left.stars)
      .slice(0, 6);
  const install = plugin.installSpec ?? `${plugin.name}@${plugin.version}`;
  const command = plugin.sourceType === 'npm'
    ? `dsh plugin --profile web add ${install}`
    : `dsh plugin --profile web add '${install}'`;
  const registryNote = plugin.sourceType === 'npm' && plugin.registry && plugin.registry !== 'https://registry.npmjs.org/'
    ? `\n# registry: ${plugin.registry}`
    : '';

  const comparePool = [...catalog.plugins.filter((candidate) => candidate.category === plugin.category)]
    .sort((left, right) => right.stars - left.stars);
  const compareRows = (comparePool.some((candidate) => candidate.name === plugin.name)
    ? comparePool
    : [plugin, ...comparePool]).slice(0, 5);

  const readmeHtml = typeof plugin.readme === 'string' && plugin.readme.trim() !== ''
    ? renderMarkdown(plugin.readme)
    : '';

  const tags = (plugin.topics ?? [])
    .map((topic) => ({ slug: tagSlug(topic), label: String(topic) }))
    .filter((tag) => tagSlugs.has(tag.slug));
  const tagLinks = tags.length === 0
    ? ''
    : `<div class="chips" style="margin-top:14px">${tags.map((tag) => `<a class="chip" href="/${lang}/t/${tag.slug}/">#${escapeHtml(tag.label)}</a>`).join('')}</div>`;

  const meta = [
    [s.fieldRepo, plugin.repoUrl ? `<a href="${escapeHtml(plugin.repoUrl)}" rel="noopener">${escapeHtml(repoSlug(plugin))}</a>` : '—'],
    ...(plugin.homepage === undefined
      ? []
      : [[s.fieldHomepage, `<a href="${escapeHtml(plugin.homepage)}" rel="noopener">${escapeHtml(new URL(plugin.homepage).host)}</a>`]]),
    [s.fieldVersion, escapeHtml(plugin.version ?? '—')],
    [s.fieldSource, escapeHtml(plugin.sourceType === 'npm' ? s.sourceNpm : s.sourceGit)],
    [s.fieldLicense, escapeHtml(plugin.license ?? '—')],
    [s.fieldLanguage, escapeHtml(plugin.language ?? '—')],
    [s.fieldTarget, plugin.dshTarget ? `<code>${escapeHtml(plugin.dshTarget)}</code>` : '—'],
    [s.fieldUpdated, escapeHtml(fmtDate(plugin.updatedAt))],
    [s.star, escapeHtml(fmtNumber(plugin.stars))],
    [s.fork, escapeHtml(fmtNumber(plugin.forks))],
  ];

  const body = `
<div class="wrap detail">
  <div>
    ${breadcrumbs([
      { name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` },
      { name: s.pluginsTitle, href: `/${lang}/plugins/` },
      { name: localized(category.title, lang), href: `/${lang}/c/${category.id}/` },
      { name: title, href: `/${lang}/${route}` },
    ])}
    <h1>${escapeHtml(title)}</h1>
    <div class="badges">
      <span class="badge ${plugin.verified ? 'ok' : ''}">${escapeHtml(plugin.verified ? s.verified : s.unconfirmed)}</span>
      <a class="badge" href="/${lang}/c/${category.id}/">${escapeHtml(localized(category.title, lang))}</a>
      <span class="badge">★ ${escapeHtml(fmtNumber(plugin.stars))}</span>
      <span class="badge">${escapeHtml(plugin.version ?? '')}</span>
      ${plugin.archived ? '<span class="badge">archived</span>' : ''}
    </div>
    <p class="lede"${contentLangAttr(localized(plugin.description, lang), lang)}>${escapeHtml(localized(plugin.description, lang))}</p>
    ${plugin.retained === true ? `<p style="color:var(--muted);font-size:14px;margin:8px 0 0">${escapeHtml(s.detailRetained)}</p>` : ''}
    ${englishReference ? `<p style="color:var(--muted);font-size:14px;margin:8px 0 0">${escapeHtml(s.englishReferenceNote)}</p>` : ''}
    ${tagLinks}

    ${editorialHtml}

    <h2>${escapeHtml(s.detailInstall)}</h2>
    <p style="color:var(--muted);margin:0 0 12px">${escapeHtml(s.detailInstallBody)} <a href="/${lang}/guide/install/" style="color:var(--accent)">${lang === 'zh' ? '安装指南' : 'install guide'} →</a></p>
    <pre class="code"><span class="p">$</span> ${escapeHtml(command)}${escapeHtml(registryNote)}</pre>

    <h2>${escapeHtml(s.detailCompatibility)}</h2>
    <p>${plugin.dshTarget ? `<code>${escapeHtml(plugin.dshTarget)}</code>` : escapeHtml(s.undeclared)}</p>

    <h2>${escapeHtml(s.detailAuthor)}</h2>
    <p>${escapeHtml(plugin.author ?? '—')} · ★ ${escapeHtml(fmtNumber(plugin.stars))} · ${escapeHtml(s.updated)} ${escapeHtml(fmtDate(plugin.updatedAt))}</p>

    ${readmeHtml === '' ? '' : `<h2>${escapeHtml(s.detailAbout)}</h2><div class="prose readme"${contentLangAttr(plugin.readme, lang)}>${readmeHtml}</div>`}

    <h2>${escapeHtml(s.compareTitle)}</h2>
    <p style="color:var(--muted);margin:0 0 12px">${escapeHtml(s.compareHint)}</p>
    <div class="compare">
      <table>
        <thead><tr>
          <th>${escapeHtml(s.comparePlugin)}</th><th>${escapeHtml(s.compareAuthor)}</th>
          <th>${escapeHtml(s.compareStars)}</th><th>${escapeHtml(s.compareVersion)}</th><th>${escapeHtml(s.compareUpdated)}</th>
        </tr></thead>
        <tbody>
${compareRows.map((entry) => {
  const current = entry.name === plugin.name;
  return `          <tr${current ? ' class="current"' : ''}>
            <td>${current
              ? `${escapeHtml(localized(entry.title, lang))} <span class="badge">${escapeHtml(s.currentRow)}</span>`
              : `<a href="/${lang}/p/${repoSlug(entry)}/">${escapeHtml(localized(entry.title, lang))}</a>`}</td>
            <td>${escapeHtml(entry.author ?? '—')}</td>
            <td>${escapeHtml(fmtNumber(entry.stars))}</td>
            <td>${escapeHtml(entry.version ?? '—')}</td>
            <td>${escapeHtml(fmtDate(entry.updatedAt))}</td>
          </tr>`;
}).join('\n')}
        </tbody>
      </table>
    </div>

    ${relatedPool.length === 0 ? '' : `<h2>${escapeHtml(s.relatedPlugins)}</h2>
    <div class="chips">
${relatedPool.map((entry) => `      <a class="chip" href="/${lang}/p/${repoSlug(entry)}/">${escapeHtml(localized(entry.title, lang))}</a>`).join('\n')}
    </div>`}

    ${authorPool.length === 0 ? '' : `<h2>${escapeHtml(s.sameAuthorPlugins)}</h2>
    <div class="chips">
${authorPool.map((entry) => `      <a class="chip" href="/${lang}/p/${repoSlug(entry)}/">${escapeHtml(localized(entry.title, lang))}</a>`).join('\n')}
    </div>`}

    <h2>${escapeHtml(s.relatedGuides)}</h2>
    <div class="chips" style="margin-bottom:0">
${GUIDES.slice(0, 3).map((guide) => `      <a class="chip" href="/${lang}/guide/${guide.slug}/">${escapeHtml(guide.title[lang])}</a>`).join('\n')}
    </div>
  </div>
  <aside>
    <h2 style="margin-top:0">${escapeHtml(s.detailMeta)}</h2>
    <div class="meta">
${meta.map(([key, value]) => `      <div><span class="k">${escapeHtml(key)}</span><span class="v">${value}</span></div>`).join('\n')}
    </div>
    <p class="note" style="margin-top:18px">${escapeHtml(s.verifiedNote)}</p>
  </aside>
</div>`;

  return page({
    lang,
    site: SITE_URL,
    route,
    title: pageTitle,
    description,
    body,
    active: 'plugins',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route,
      title: pageTitle,
      description,
      siteUrl: SITE_URL,
      type: 'article',
      publishedTime: plugin.createdAt,
      modifiedTime: modifiedAt,
      noindex,
      alternateLangs,
      jsonLd: [
        softwareJsonLd({ ...plugin, updatedAt: modifiedAt }, lang, SITE_URL, title, summarize(plugin.description, lang, 300)),
        breadcrumbJsonLd([
          { name: s.brand, path: `/${lang}/` },
          { name: s.pluginsTitle, path: `/${lang}/plugins/` },
          { name: localized(category.title, lang), path: `/${lang}/c/${category.id}/` },
          { name: title, path: `/${lang}/${route}` },
        ], SITE_URL),
      ],
    }),
  });
}

function homePage(catalog, lang) {
  const s = t(lang);
  const { totals, plugins } = catalog;
  const strong = sortedByStars(plugins.filter((plugin) => plugin.verified || plugin.dshTarget !== undefined));
  const picks = [...strong, ...sortedByStars(plugins.filter((plugin) => !strong.includes(plugin)))].slice(0, 6);
  const thisWeek = countThisWeek(plugins);
  const recent = [...plugins]
    .filter((plugin) => Number.isFinite(Date.parse(plugin.updatedAt ?? '')))
    .sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt))
    .slice(0, 8);
  const body = `
<section class="hero"><div class="wrap">
  <h1>${escapeHtml(s.heroTitle)}</h1>
  <p>${escapeHtml(s.heroBody)}</p>
  ${searchForm(lang)}
  <div class="stats">
    ${stat(fmtNumber(totals.plugins), s.stats.plugins)}
    ${stat(fmtNumber(totals.verified), s.stats.verified)}
    ${stat(fmtNumber(totals.npm), s.stats.npm)}
    ${stat(fmtNumber(totals.stars), s.stats.stars)}
  </div>
  <div class="index-badge">
    <span class="tick">✓</span>
    <span>${escapeHtml(s.indexBadgeSpec)}</span>
    <span class="sep">·</span>
    <span>${escapeHtml(format(s.indexBadgeCount, { n: new Intl.NumberFormat('en-US').format(totals.plugins) }))}</span>
    <a href="/api/index.json">${escapeHtml(s.indexBadgeLink)}</a>
  </div>
</div></section>
${installPanelBlock(lang)}

<section class="block"><div class="wrap">
  <div class="prose" style="max-width:78ch">
    <h2>${escapeHtml(s.whatIsTitle)}</h2>
    <p>${escapeHtml(s.whatIsBody)}</p>
    <p><a href="/${lang}/guide/install/" style="color:var(--accent)">${escapeHtml(s.nav.guides)}</a> · <a href="/${lang}/guide/market-index/" style="color:var(--accent)">${escapeHtml(s.indexPanelTitle)}</a> · <a href="/${lang}/submit/" style="color:var(--accent)">${escapeHtml(s.nav.submit)}</a></p>
  </div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(s.categoriesTitle)}</h2><p>${escapeHtml(s.categoriesBody)}</p></div>
  <a class="more" href="/${lang}/plugins/">${escapeHtml(s.viewAll)} →</a></div>
  <div class="cats">
${categoryCards(plugins, lang)}
  </div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(s.featuredTitle)}</h2><p>${escapeHtml(s.featuredBody)}</p></div>
  <a class="more" href="/${lang}/plugins/">${escapeHtml(s.viewAll)} →</a></div>
  <div class="grid">
${picks.map((plugin) => card(plugin, lang, summarize(plugin.description, lang))).join('\n')}
  </div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(s.recentTitle)}</h2><p>${escapeHtml(s.recentBody)}</p></div>
  <a class="more" href="/${lang}/new/">${escapeHtml(thisWeek > 0 ? format(s.newHomeLink, { n: thisWeek }) : s.newHomeLinkIdle)}</a></div>
  <ul class="recent">
${recent.map((plugin) => `    <li><a href="/${lang}/p/${repoSlug(plugin)}/">${escapeHtml(localized(plugin.title, lang))}</a><span class="meta">${escapeHtml(localized(categoryById(plugin.category).title, lang))} · ${escapeHtml(plugin.author ?? '')} · ${escapeHtml(fmtDate(plugin.updatedAt))}</span></li>`).join('\n')}
  </ul>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(s.guidesTitle)}</h2><p>${escapeHtml(s.guidesBody)}</p></div>
  <a class="more" href="/${lang}/guide/">${escapeHtml(s.viewAll)} →</a></div>
  <div class="cats">
${GUIDES.slice(0, 6).map((guide) => `<a class="cat" href="/${lang}/guide/${guide.slug}/">
  <div class="name">${escapeHtml(guide.title[lang])}</div>
  <div class="blurb">${escapeHtml(guide.description[lang])}</div>
</a>`).join('\n')}
  </div>
</div></section>`;

  return page({
    lang,
    site: SITE_URL,
    route: '',
    title: s.homeTitle,
    description: s.homeDescription,
    body,
    active: 'home',
    appendBrand: false,
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route: '',
      title: s.homeTitle,
      description: s.homeDescription,
      siteUrl: SITE_URL,
      jsonLd: [
        websiteJsonLd(lang, SITE_URL, s.homeDescription),
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: s.featuredTitle,
          itemListElement: picks.map((plugin, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: localized(plugin.title, lang),
            url: absolute(lang, `p/${repoSlug(plugin)}/`),
          })),
        },
      ],
    }),
  });
}

/**
 * The domain root.
 *
 * GitHub Pages cannot answer a 301, and the previous 243-byte meta refresh left the most
 * linked URL on the site with no content at all — the one page every profile, README badge
 * and forum post points at. This is a real bilingual gateway instead: self-canonical, with
 * /zh/ and /en/ declared as its language versions and the root as `x-default`.
 */
function rootPage(catalog) {
  const zh = t('zh');
  const en = t('en');
  const { totals, plugins } = catalog;
  const picks = sortedByStars(plugins).slice(0, 6);
  const languageCard = (href, name, blurb, entry, extra = '') => `<a class="cat" href="${href}"${extra}>
  <div class="name">${escapeHtml(name)}</div>
  <div class="blurb">${escapeHtml(blurb)}</div>
  <div class="count">${escapeHtml(entry)}</div>
</a>`;

  const body = `
<section class="hero"><div class="wrap">
  <h1>${escapeHtml(zh.rootH1)}</h1>
  <p lang="en">${escapeHtml(`DSH Plugin Market — ${en.rootLede}`)}</p>
  <p>${escapeHtml(zh.rootLede)}</p>
  <div class="stats">
    ${stat(fmtNumber(totals.plugins), zh.stats.plugins)}
    ${stat(fmtNumber(totals.verified), zh.stats.verified)}
    ${stat(fmtNumber(totals.npm), zh.stats.npm)}
    ${stat(fmtNumber(totals.stars), zh.stats.stars)}
  </div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(zh.rootEntryTitle)}</h2></div></div>
  <div class="cats">
${languageCard('/zh/', '中文', format(zh.rootZhBlurb, { n: new Intl.NumberFormat('en-US').format(totals.plugins) }), zh.rootZhEntry, ' hreflang="zh-CN" lang="zh-CN"')}
${languageCard('/en/', 'English', en.rootEnBlurb, en.rootEnEntry, ' hreflang="en" lang="en"')}
  </div>
</div></section>

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(zh.categoriesTitle)}</h2><p>${escapeHtml(zh.categoriesBody)}</p></div>
  <a class="more" href="/zh/plugins/">${escapeHtml(zh.viewAll)} →</a></div>
  <div class="cats">
${categoryCards(plugins, 'zh')}
  </div>
</div></section>
${installPanelBlock('zh')}

<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(zh.featuredTitle)}</h2><p>${escapeHtml(zh.featuredBody)}</p></div>
  <a class="more" href="/zh/plugins/">${escapeHtml(zh.viewAll)} →</a></div>
  <div class="grid">
${picks.map((plugin) => card(plugin, 'zh', summarize(plugin.description, 'zh'))).join('\n')}
  </div>
</div></section>`;

  return page({
    lang: 'zh',
    site: SITE_URL,
    route: '',
    title: zh.rootTitle,
    description: zh.rootDescription,
    body,
    active: 'home',
    appendBrand: false,
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang: 'zh',
      route: '',
      title: zh.rootTitle,
      description: zh.rootDescription,
      siteUrl: SITE_URL,
      canonical: `${SITE_URL}/`,
      alternateLinks: [
        { hreflang: 'zh-CN', href: `${SITE_URL}/zh/` },
        { hreflang: 'en', href: `${SITE_URL}/en/` },
        { hreflang: 'x-default', href: `${SITE_URL}/` },
      ],
      jsonLd: [{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME_ZH,
        alternateName: SITE_NAME_EN,
        url: `${SITE_URL}/`,
        description: zh.rootDescription,
        inLanguage: [HTML_LANG.zh, HTML_LANG.en],
        publisher: { '@id': `${SITE_URL}/#organization` },
        sameAs: ['https://github.com/dshbazaar/dshbazaar'],
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/zh/search/?q={search_term_string}` },
          'query-input': 'required name=search_term_string',
        },
      }],
    }),
  });
}

function installPanelBlock(lang) {
  const s = t(lang);
  const indexUrl = `${SITE_URL}/api/index.json`;
  return `<section class="block install"><div class="wrap">
  <div class="install-card">
    <div class="install-main">
      <h2>${escapeHtml(s.installPanelTitle)}</h2>
      <p>${escapeHtml(s.installPanelBody)}</p>
      <div class="install-command">
        <pre class="code"><span class="p">$</span> ${escapeHtml(INSTALL_COMMAND)}</pre>
        <button class="copy" type="button" data-copy="${escapeHtml(INSTALL_COMMAND)}" data-copied-label="${escapeHtml(s.copied)}">${escapeHtml(s.copy)}</button>
      </div>
      <div class="note">${escapeHtml(s.installPanelNote)}</div>
    </div>
    <div class="install-side">
      <h3>${escapeHtml(s.indexPanelTitle)}</h3>
      <p>${escapeHtml(s.indexPanelBody)}</p>
      <div class="install-command">
        <pre class="code">${escapeHtml(indexUrl)}</pre>
        <button class="copy" type="button" data-copy="${escapeHtml(indexUrl)}" data-copied-label="${escapeHtml(s.copied)}">${escapeHtml(s.copy)}</button>
      </div>
    </div>
  </div>
</div></section>`;
}

function guidesIndexPage(catalog, lang) {
  const s = t(lang);
  const body = `
<div class="wrap" style="padding:44px 0 60px">
  ${breadcrumbs([{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.guidesTitle, href: `/${lang}/guide/` }])}
  <h1 class="page-title">${escapeHtml(s.guidesIndexTitle)}</h1>
  <p style="color:var(--muted);max-width:62ch">${escapeHtml(s.guidesBody)}</p>
  <div class="cats" style="margin-top:26px">
${GUIDES.map((guide) => `<a class="cat" href="/${lang}/guide/${guide.slug}/">
  <div class="name">${escapeHtml(guide.title[lang])}</div>
  <div class="blurb">${escapeHtml(guide.description[lang])}</div>
</a>`).join('\n')}
  </div>
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route: 'guide/',
    title: s.guidesIndexTitle,
    description: s.guidesBody,
    body,
    active: 'guides',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route: 'guide/',
      title: s.guidesIndexTitle,
      description: s.guidesBody,
      siteUrl: SITE_URL,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: s.guidesTitle,
          description: s.guidesBody,
          inLanguage: HTML_LANG[lang],
          url: absolute(lang, 'guide/'),
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: GUIDES.length,
            itemListElement: GUIDES.map((guide, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: guide.title[lang],
              url: absolute(lang, `guide/${guide.slug}/`),
            })),
          },
        },
        breadcrumbJsonLd([{ name: s.brand, path: `/${lang}/` }, { name: s.guidesTitle, path: `/${lang}/guide/` }], SITE_URL),
      ],
    }),
  });
}

function guidePage(catalog, guide, lang) {
  const s = t(lang);
  const title = guide.title[lang];
  const description = guide.description[lang];
  const updated = guide.updated ?? EDITORIAL_UPDATED;
  const others = GUIDES.filter((entry) => entry.slug !== guide.slug).slice(0, 3);
  const related = [
    { href: `/${lang}/plugins/`, name: s.pluginsTitle },
    { href: `/${lang}/guide/picks/`, name: s.picksTitle },
    { href: `/${lang}/c/tools/`, name: localized(categoryById('tools').title, lang) },
    { href: `/${lang}/submit/`, name: s.submitTitle },
  ];
  const body = `
<div class="wrap" style="padding:44px 0 64px">
  ${breadcrumbs([{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.guidesTitle, href: `/${lang}/guide/` }, { name: title, href: `/${lang}/guide/${guide.slug}/` }])}
  <article class="prose" style="max-width:74ch">
    <h1 class="page-title">${escapeHtml(title)}</h1>
    <p style="color:var(--muted);font-size:13px">${escapeHtml(s.guideUpdated)} ${escapeHtml(fmtDate(updated))}</p>
    ${guide.body[lang]}
    <h2>${escapeHtml(s.relatedPages)}</h2>
    <div class="chips" style="margin-bottom:0">
${related.map((entry) => `      <a class="chip" href="${entry.href}">${escapeHtml(entry.name)}</a>`).join('\n')}
    </div>
  </article>
  <div class="cats" style="margin-top:40px">
${others.map((entry) => `<a class="cat" href="/${lang}/guide/${entry.slug}/">
  <div class="name">${escapeHtml(entry.title[lang])}</div>
  <div class="blurb">${escapeHtml(entry.description[lang])}</div>
</a>`).join('\n')}
  </div>
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route: `guide/${guide.slug}/`,
    title,
    description,
    body,
    active: 'guides',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route: `guide/${guide.slug}/`,
      title,
      description,
      siteUrl: SITE_URL,
      type: 'article',
      publishedTime: guide.published ?? updated,
      modifiedTime: updated,
      jsonLd: [
        techArticleJsonLd({
          lang,
          siteUrl: SITE_URL,
          route: `guide/${guide.slug}/`,
          title,
          description,
          published: guide.published ?? updated,
          modified: updated,
        }),
        breadcrumbJsonLd([
          { name: s.brand, path: `/${lang}/` },
          { name: s.guidesTitle, path: `/${lang}/guide/` },
          { name: title, path: `/${lang}/guide/${guide.slug}/` },
        ], SITE_URL),
      ],
    }),
  });
}

function picksPage(catalog, lang) {
  const s = t(lang);
  const candidates = sortedByStars(catalog.plugins.filter((plugin) => plugin.verified));
  const picks = candidates.slice(0, 12);
  const title = `${s.picksTitle}${lang === 'zh' ? `：${picks.length} 个` : `: ${picks.length}`}`;
  const rows = picks.map((plugin, index) => {
    const install = plugin.installSpec ?? `${plugin.name}@${plugin.version}`;
    const command = plugin.sourceType === 'npm' ? `dsh plugin --profile web add ${install}` : `dsh plugin --profile web add '${install}'`;
    return `<h2>${index + 1}. ${escapeHtml(localized(plugin.title, lang))}</h2>
<p>${escapeHtml(summarize(plugin.description, lang, 220))}</p>
<pre class="code"><span class="p">$</span> ${escapeHtml(command)}</pre>
<p><a href="/${lang}/p/${repoSlug(plugin)}/">${lang === 'zh' ? '查看详情' : 'Details'} →</a> · ★ ${escapeHtml(fmtNumber(plugin.stars))} · ${escapeHtml(plugin.version ?? '')}</p>`;
  }).join('\n');

  const body = `
<div class="wrap" style="padding:44px 0 64px">
  ${breadcrumbs([{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.guidesTitle, href: `/${lang}/guide/` }, { name: s.picksTitle, href: `/${lang}/guide/picks/` }])}
  <article class="prose" style="max-width:74ch">
    <h1 class="page-title">${escapeHtml(s.picksTitle)}</h1>
    <p>${escapeHtml(format(s.picksCount, { n: catalog.plugins.length, m: picks.length }))}</p>
    <div class="note">${escapeHtml(s.picksCriteria)}</div>
    ${rows}
  </article>
</div>`;

  return page({
    lang,
    site: SITE_URL,
    route: 'guide/picks/',
    title,
    description: s.picksBody,
    body,
    active: 'guides',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route: 'guide/picks/',
      title,
      description: s.picksBody,
      siteUrl: SITE_URL,
      type: 'article',
      modifiedTime: catalog.generatedAt,
      jsonLd: [{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: title,
        numberOfItems: picks.length,
        itemListOrder: 'https://schema.org/ItemListOrderDescending',
        itemListElement: picks.map((plugin, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: localized(plugin.title, lang),
          url: absolute(lang, `p/${repoSlug(plugin)}/`),
        })),
      }],
    }),
  });
}

function tagPage(catalog, tag, lang, pageNumber = 1) {
  const s = t(lang);
  const all = sortedByStars(tag.plugins);
  const totalPages = pageCount(all.length);
  const current = Math.min(pageNumber, totalPages);
  const plugins = all.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const noindex = !shouldIndexTag(tag);
  const base = `/${lang}/t/${tag.slug}/`;
  const route = listRoute(`t/${tag.slug}/`, current);
  const pageSuffix = current > 1 ? (lang === 'zh' ? `（第 ${current} 页）` : ` - page ${current}`) : '';
  const title = lang === 'zh'
    ? `#${tag.label}：${all.length} 个 DSH 插件${pageSuffix}`
    : `#${tag.label}: ${all.length} DSH plugins${pageSuffix}`;
  const description = tagMetaDescription(tag, plugins, lang, current);
  const bodyDescription = format(s.tagBody, { n: all.length });
  const body = `
<div class="wrap" style="padding:44px 0 60px">
  ${breadcrumbs([
    { name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` },
    { name: s.pluginsTitle, href: `/${lang}/plugins/` },
    { name: `#${tag.label}`, href: `/${lang}/${route}` },
  ])}
  <div class="section-head"><div><h1 class="page-title">${escapeHtml(title)}</h1><p>${escapeHtml(bodyDescription)}</p></div>
  <a class="more" href="/${lang}/plugins/">${escapeHtml(s.viewAll)} →</a></div>
  <div class="grid">
${plugins.map((plugin) => card(plugin, lang, summarize(plugin.description, lang))).join('\n')}
  </div>
  ${pagination({ lang, basePath: base, page: current, total: totalPages, s })}
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route,
    title,
    description,
    body,
    active: 'plugins',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route,
      title,
      description,
      siteUrl: SITE_URL,
      noindex,
      alternateLangs: noindex ? [] : LANGS,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          inLanguage: HTML_LANG[lang],
          url: absolute(lang, route),
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: plugins.length,
            itemListOrder: 'https://schema.org/ItemListOrderDescending',
            itemListElement: plugins.map((plugin, index) => ({
              '@type': 'ListItem',
              position: (current - 1) * PAGE_SIZE + index + 1,
              name: localized(plugin.title, lang),
              url: absolute(lang, `p/${repoSlug(plugin)}/`),
            })),
          },
        },
        breadcrumbJsonLd([
          { name: s.brand, path: `/${lang}/` },
          { name: s.pluginsTitle, path: `/${lang}/plugins/` },
          { name: `#${tag.label}`, path: `/${lang}/${route}` },
        ], SITE_URL),
      ],
    }),
  });
}

const WEEK_MS = 7 * 86_400_000;

/** UTC midnight of the Monday that starts the week containing `time`. */
function weekStart(time) {
  const date = new Date(time);
  const midnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const mondayOffset = (new Date(midnight).getUTCDay() + 6) % 7;
  return midnight - mondayOffset * 86_400_000;
}

/**
 * Plugins grouped by the week their repository was created, newest week first.
 *
 * Creation date — not the last push — is what makes a plugin new to the ecosystem, so
 * this page stays a stable entry point for returning readers and for crawlers looking
 * for something that changed since the last visit.
 */
function newPluginsByWeek(plugins, weeks = 8) {
  const currentStart = weekStart(Date.now());
  const oldest = currentStart - (weeks - 1) * WEEK_MS;
  const buckets = new Map();
  for (const plugin of plugins) {
    const created = Date.parse(plugin.createdAt ?? '');
    if (!Number.isFinite(created)) continue;
    const start = weekStart(created);
    if (start < oldest || start > currentStart) continue;
    const bucket = buckets.get(start) ?? [];
    bucket.push(plugin);
    buckets.set(start, bucket);
  }
  return [...buckets.entries()]
    .sort((left, right) => right[0] - left[0])
    .map(([start, group]) => ({
      start,
      end: start + WEEK_MS - 86_400_000,
      // Newest first inside the week; stars break ties so a busy week still leads with signal.
      plugins: [...group].sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt) || right.stars - left.stars),
    }));
}

/** How many plugins first appeared this calendar week; used by the home page link. */
const countThisWeek = (plugins) => newPluginsByWeek(plugins, 1).find((bucket) => bucket.start === weekStart(Date.now()))?.plugins.length ?? 0;

const NEW_PAGE_PER_WEEK = 48;

function newPage(catalog, lang) {
  const s = t(lang);
  const currentStart = weekStart(Date.now());
  // The current week always leads the page, even before the first plugin lands in it:
  // a returning reader should see "0 this week" rather than a page that silently starts
  // three weeks back.
  const weeks = newPluginsByWeek(catalog.plugins, 8);
  if (weeks[0]?.start !== currentStart) {
    weeks.unshift({ start: currentStart, end: currentStart + WEEK_MS - 86_400_000, plugins: [] });
  }
  const description = truncateMeta(s.newDescription, metaLimit(lang));
  const weekHeading = (bucket, index) => {
    const range = format(s.newWeekRange, {
      from: fmtDate(new Date(bucket.start).toISOString()),
      to: fmtDate(new Date(bucket.end).toISOString()),
    });
    const label = index === 0 && bucket.start === currentStart ? `${s.newThisWeek} · ${range}` : `${format(s.newWeeksAgo, { n: Math.round((currentStart - bucket.start) / WEEK_MS) })} · ${range}`;
    return `${label} · ${format(s.newCount, { n: bucket.plugins.length })}`;
  };

  const sections = weeks.map((bucket, index) => {
    const shown = bucket.plugins.slice(0, NEW_PAGE_PER_WEEK);
    const overflow = bucket.plugins.length > shown.length
      ? `<p class="note">${escapeHtml(s.newMore)} <a href="/${lang}/plugins/" style="color:var(--accent)">${escapeHtml(s.newAllPlugins)}</a>${lang === 'zh' ? '。' : '.'}</p>`
      : '';
    const emptyWeek = shown.length === 0 ? `<p class="note">${escapeHtml(s.newEmpty)}</p>` : '';
    if (index === 0) {
      return `<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(weekHeading(bucket, index))}</h2></div></div>
  ${emptyWeek}
  <div class="grid">
${shown.map((plugin) => card(plugin, lang, summarize(plugin.description, lang))).join('\n')}
  </div>
  ${overflow}
</div></section>`;
    }
    return `<section class="block"><div class="wrap">
  <div class="section-head"><div><h2>${escapeHtml(weekHeading(bucket, index))}</h2></div></div>
  ${emptyWeek}
  <ul class="recent">
${shown.map((plugin) => `    <li><a href="/${lang}/p/${repoSlug(plugin)}/">${escapeHtml(localized(plugin.title, lang))}</a><span class="meta">${escapeHtml(localized(categoryById(plugin.category).title, lang))} · ${escapeHtml(plugin.author ?? '')} · ★ ${escapeHtml(fmtNumber(plugin.stars))}</span></li>`).join('\n')}
  </ul>
  ${overflow}
</div></section>`;
  }).join('\n');

  const thisWeek = countThisWeek(catalog.plugins);

  const body = `
<div class="wrap" style="padding:44px 0 20px">
  ${breadcrumbs([{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.newNav, href: `/${lang}/new/` }])}
  <div class="section-head">
    <div><h1 class="page-title">${escapeHtml(s.newTitle)}</h1><p class="list-intro">${escapeHtml(s.newBody)}</p></div>
    <div style="text-align:right;white-space:nowrap">
      <div style="color:var(--muted);font:500 13px var(--mono)">${escapeHtml(s.newThisWeek)} · ${format(s.newCount, { n: thisWeek })}</div>
      <a class="more" href="/${lang}/new/feed.xml" style="color:var(--accent);font-size:14px">RSS</a>
    </div>
  </div>
</div>
${sections}`;

  const itemList = weeks[0]?.plugins.slice(0, NEW_PAGE_PER_WEEK) ?? [];
  return page({
    lang,
    site: SITE_URL,
    route: 'new/',
    title: s.newTitle,
    description,
    body,
    active: 'new',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route: 'new/',
      title: `${s.newTitle} - ${s.brand}`,
      description,
      siteUrl: SITE_URL,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: s.newTitle,
          inLanguage: HTML_LANG[lang],
          url: absolute(lang, 'new/'),
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: itemList.length,
            itemListOrder: 'https://schema.org/ItemListOrderDescending',
            itemListElement: itemList.map((plugin, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: localized(plugin.title, lang),
              url: absolute(lang, `p/${repoSlug(plugin)}/`),
            })),
          },
        },
        breadcrumbJsonLd([{ name: s.brand, path: `/${lang}/` }, { name: s.newNav, path: `/${lang}/new/` }], SITE_URL),
      ],
    }),
  });
}

function searchPage(catalog, lang) {
  const s = t(lang);
  const body = `
<div class="wrap" style="padding:44px 0 60px" data-search-page>
  ${breadcrumbs([{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.searchTitle, href: `/${lang}/search/` }])}
  <h1 class="page-title">${escapeHtml(s.searchTitle)}</h1>
  <p style="color:var(--muted)">${escapeHtml(s.searchBody)}</p>
  <form class="search" style="margin:18px 0 26px" action="/${lang}/search/" method="get">
    <input type="search" name="q" data-search-input placeholder="${escapeHtml(s.searchPlaceholder)}" aria-label="${escapeHtml(s.searchPlaceholder)}">
    <button type="submit">${escapeHtml(s.searchButton)}</button>
  </form>
  <div class="grid" data-search-results></div>
  <div class="empty" data-search-empty hidden>${escapeHtml(s.searchEmpty)}</div>
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route: 'search/',
    title: s.searchTitle,
    description: s.searchBody,
    body,
    active: 'plugins',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route: 'search/',
      title: `${s.searchTitle} - ${s.brand}`,
      description: s.searchBody,
      siteUrl: SITE_URL,
      noindex: true,
    }),
  });
}

function submitPage(catalog, lang) {
  const s = t(lang);
  const body = `
<div class="wrap" style="padding:56px 0 64px">
  <div class="prose">
    <h1 class="page-title">${escapeHtml(s.submitTitle)}</h1>
    <p>${escapeHtml(s.submitBody)}</p>
    <ol>
${s.submitSteps.map((step) => `      <li>${escapeHtml(step)}</li>`).join('\n')}
    </ol>
    <div class="note">${escapeHtml(s.submitNote)}</div>
    <h2>${escapeHtml(s.aboutIndexTitle)}</h2>
    <p>${escapeHtml(s.aboutIndexBody)}</p>
    <pre class="code">${escapeHtml(`${SITE_URL}/api/index.json`)}</pre>
  </div>
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route: 'submit/',
    title: s.submitTitle,
    description: s.submitDescription,
    body,
    active: 'submit',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang, route: 'submit/', title: s.submitTitle, description: s.submitDescription, siteUrl: SITE_URL,
      jsonLd: [breadcrumbJsonLd([{ name: s.brand, path: `/${lang}/` }, { name: s.submitTitle, path: `/${lang}/submit/` }], SITE_URL)],
    }),
  });
}

function aboutPage(catalog, lang) {
  const s = t(lang);
  const body = `
<div class="wrap" style="padding:56px 0 64px">
  <div class="prose">
    <h1 class="page-title">${escapeHtml(s.aboutTitle)}</h1>
    <p>${escapeHtml(s.aboutBody)}</p>
    <ul>
${s.aboutPoints.map((point) => `      <li>${escapeHtml(point)}</li>`).join('\n')}
    </ul>
    <h2>${escapeHtml(s.aboutMethodTitle)}</h2>
    <p>${escapeHtml(s.aboutMethodBody)}</p>
    <p><a href="https://github.com/dshbazaar/dshbazaar/issues" rel="noopener" style="color:var(--accent)">GitHub Issues</a> · <a href="/${lang}/badge/" style="color:var(--accent)">${escapeHtml(s.badgeTitle)}</a></p>
    <h2>${escapeHtml(s.aboutIndexTitle)}</h2>
    <p>${escapeHtml(s.aboutIndexBody)}</p>
    <pre class="code">${escapeHtml(`${SITE_URL}/api/index.json`)}</pre>
    <p style="margin-top:26px"><a href="/api/catalog.json" style="color:var(--accent)">catalog.json</a> · <a href="/api/index.json" style="color:var(--accent)">index.json</a></p>
  </div>
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route: 'about/',
    title: s.aboutTitle,
    description: s.aboutDescription,
    body,
    active: 'about',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang, route: 'about/', title: s.aboutTitle, description: s.aboutDescription, siteUrl: SITE_URL,
      jsonLd: [breadcrumbJsonLd([{ name: s.brand, path: `/${lang}/` }, { name: s.aboutTitle, path: `/${lang}/about/` }], SITE_URL)],
    }),
  });
}

function badgePage(catalog, lang) {
  const s = t(lang);
  const markdown = `[![Featured on DSHBazaar](${SITE_URL}/assets/badge.svg)](${SITE_URL}/${lang}/p/OWNER/REPO/)`;
  const html = `<a href="${SITE_URL}/${lang}/p/OWNER/REPO/"><img src="${SITE_URL}/assets/badge.svg" alt="Featured on DSHBazaar" width="220" height="40"></a>`;
  const body = `
<div class="wrap" style="padding:44px 0 64px">
  ${breadcrumbs([{ name: lang === 'zh' ? '首页' : 'Home', href: `/${lang}/` }, { name: s.badgeTitle, href: `/${lang}/badge/` }])}
  <div class="prose" style="max-width:74ch">
    <h1 class="page-title">${escapeHtml(s.badgeTitle)}</h1>
    <p>${escapeHtml(s.badgeBody)}</p>
    <h2>${escapeHtml(s.badgePreview)}</h2>
    <p><img src="/assets/badge.svg" alt="Featured on DSHBazaar" width="220" height="40"></p>
    <h2>${escapeHtml(s.badgeMarkdownTitle)}</h2>
    <div class="install-command">
      <pre class="code">${escapeHtml(markdown)}</pre>
      <button class="copy" type="button" data-copy="${escapeHtml(markdown)}" data-copied-label="${escapeHtml(s.copied)}">${escapeHtml(s.copy)}</button>
    </div>
    <h2>${escapeHtml(s.badgeHtmlTitle)}</h2>
    <div class="install-command">
      <pre class="code">${escapeHtml(html)}</pre>
      <button class="copy" type="button" data-copy="${escapeHtml(html)}" data-copied-label="${escapeHtml(s.copied)}">${escapeHtml(s.copy)}</button>
    </div>
    <p class="note">${escapeHtml(s.badgeNote)}</p>
  </div>
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route: 'badge/',
    title: s.badgeTitle,
    description: s.badgeBody,
    body,
    active: 'about',
    generatedAt: catalog.generatedAt,
    headExtra: head({
      lang,
      route: 'badge/',
      title: s.badgeTitle,
      description: s.badgeBody,
      siteUrl: SITE_URL,
      jsonLd: [breadcrumbJsonLd([{ name: s.brand, path: `/${lang}/` }, { name: s.badgeTitle, path: `/${lang}/badge/` }], SITE_URL)],
    }),
  });
}

function redirectPage(lang, targetSlug) {
  const target = `${SITE_URL}/${lang}/p/${targetSlug}/`;
  const label = lang === 'zh' ? '页面已迁移' : 'This page moved';
  return `<!doctype html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=${target}">
<link rel="canonical" href="${target}">
<meta name="robots" content="noindex,follow">
<meta name="description" content="${label}: ${target}">
<title>${label} · ${targetSlug}</title>
</head>
<body><h1>${label}</h1><p><a href="${target}">${target}</a></p></body>
</html>
`;
}

function notFoundPage(lang) {
  const s = t(lang);
  const body = `<div class="wrap" style="padding:72px 0 80px">
  <h1 class="page-title">${escapeHtml(s.notFoundTitle)}</h1>
  <p style="color:var(--muted);max-width:62ch">${escapeHtml(s.notFoundBody)}</p>
  <p style="color:var(--muted);max-width:62ch">${escapeHtml(s.notFoundHelp)}</p>
  ${searchForm(lang)}
  <div class="chips" style="margin-top:24px">
${CATEGORIES.slice(0, 6).map((category) => `    <a class="chip" href="/${lang}/c/${category.id}/">${escapeHtml(localized(category.title, lang))}</a>`).join('\n')}
  </div>
  <p style="margin-top:22px"><a href="/${lang}/plugins/" style="color:var(--accent)">${escapeHtml(s.nav.plugins)} →</a> · <a href="/${lang}/guide/" style="color:var(--accent)">${escapeHtml(s.nav.guides)} →</a></p>
</div>`;
  return page({
    lang,
    site: SITE_URL,
    route: '',
    title: s.notFoundTitle,
    body,
    generatedAt: new Date().toISOString(),
    headExtra: '<meta name="robots" content="noindex,follow">',
  });
}

const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#0c0e10"/><circle cx="16" cy="16" r="6" fill="#d9a34a"/><circle cx="16" cy="16" r="10" fill="none" stroke="#262b30" stroke-width="2"/></svg>
`;

const xmlEscape = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

/** RSS for readers and aggregators; the HTML lists are the canonical browsing surface. */
function rssFeed(catalog, lang, {
  items: source,
  title,
  description,
  channelPath = `/${lang}/`,
  selfPath = `/${lang}/feed.xml`,
  entryDescription,
  entryDate,
} = {}) {
  const s = t(lang);
  const feedTitle = title ?? `${s.brand} · ${s.tagline}`;
  const feedDescription = description ?? s.homeDescription;
  const describe = entryDescription ?? ((plugin) => summarize(plugin.description, lang, 300));
  const items = (source ?? [...catalog.plugins]
    .filter((plugin) => Number.isFinite(Date.parse(plugin.updatedAt ?? '')))
    .sort((left, right) => Date.parse(right.updatedAt) - Date.parse(left.updatedAt)))
    .slice(0, 50);
  const stampOf = (plugin) => entryDate?.(plugin) ?? plugin.updatedAt;
  const lastBuild = stampOf(items[0] ?? {}) ?? catalog.generatedAt;
  const lastBuildDate = Number.isFinite(Date.parse(lastBuild)) ? new Date(lastBuild).toUTCString() : new Date().toUTCString();
  const entries = items.map((plugin) => {
    const link = absolute(lang, `p/${repoSlug(plugin)}/`);
    const category = localized(categoryById(plugin.category).title, lang);
    const published = stampOf(plugin);
    return `    <item>
      <title>${xmlEscape(localized(plugin.title, lang))}</title>
      <link>${xmlEscape(link)}</link>
      <guid isPermaLink="true">${xmlEscape(link)}</guid>
      <pubDate>${new Date(published).toUTCString()}</pubDate>
      <category>${xmlEscape(category)}</category>
      <description>${xmlEscape(describe(plugin))}</description>
    </item>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(feedTitle)}</title>
    <link>${xmlEscape(`${SITE_URL}${channelPath}`)}</link>
    <description>${xmlEscape(feedDescription)}</description>
    <language>${HTML_LANG[lang]}</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${xmlEscape(`${SITE_URL}${selfPath}`)}" rel="self" type="application/rss+xml"/>
${entries}
  </channel>
</rss>
`;
}

function sitemapEntry(loc, lastmod, langRoute, languages = LANGS) {
  const alternatesXml = alternates(langRoute, SITE_URL, languages)
    .map((alternate) => `<xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeHtml(alternate.href)}"/>`)
    .join('');
  return `  <url><loc>${escapeHtml(loc)}</loc><lastmod>${lastmod}</lastmod>${alternatesXml}</url>`;
}

function sitemapFile(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
}

async function main() {
  // Prefer the build copy that still carries each repository's README text.
  const buildCopy = resolve(ROOT, 'data/catalog.build.json');
  const catalog = await readFile(buildCopy, 'utf8')
    .then((text) => JSON.parse(text))
    .catch(() => readFile(resolve(OUT, 'api/catalog.json'), 'utf8').then((text) => JSON.parse(text)));
  const lastmod = (catalog.generatedAt ?? new Date().toISOString()).slice(0, 10);
  // Pages exist for the sample and for repositories kept from earlier samples; lists,
  // tags and search describe the sample only.
  const plugins = catalog.plugins;
  const retained = Array.isArray(catalog.retained) ? catalog.retained : [];
  const allPlugins = [...plugins, ...retained];
  const tags = buildTags(plugins);
  const tagSlugs = new Set(tags.map((tag) => tag.slug));

  await mkdir(resolve(OUT, 'assets'), { recursive: true });
  await copyFile(resolve(ROOT, 'site/assets/style.css'), resolve(OUT, 'assets/style.css'));
  await copyFile(resolve(ROOT, 'site/assets/app.js'), resolve(OUT, 'assets/app.js'));
  await copyFile(resolve(ROOT, 'site/assets/og.png'), resolve(OUT, 'assets/og.png'));
  await copyFile(resolve(ROOT, 'site/assets/logo.png'), resolve(OUT, 'assets/logo.png'));
  await copyFile(resolve(ROOT, 'site/assets/badge.svg'), resolve(OUT, 'assets/badge.svg'));
  // Search-engine ownership files must stay at the root and must never be removed.
  for (const name of await readdir(resolve(ROOT, 'site'))) {
    if (/^google[0-9a-f]+\.html$/u.test(name) || /^[0-9a-f]{32}\.txt$/u.test(name)) {
      await copyFile(resolve(ROOT, 'site', name), resolve(OUT, name));
    }
  }
  await write('assets/favicon.svg', FAVICON);

  const pages = [];
  for (const lang of LANGS) {
    await write(`${lang}/index.html`, homePage(catalog, lang));
    await write(`${lang}/submit/index.html`, submitPage(catalog, lang));
    await write(`${lang}/about/index.html`, aboutPage(catalog, lang));
    await write(`${lang}/badge/index.html`, badgePage(catalog, lang));
    await write(`${lang}/search/index.html`, searchPage(catalog, lang));
    await write(`${lang}/guide/index.html`, guidesIndexPage(catalog, lang));
    await write(`${lang}/guide/picks/index.html`, picksPage(catalog, lang));
    await write(`${lang}/new/index.html`, newPage(catalog, lang));
    pages.push(`${lang}/`, `${lang}/submit/`, `${lang}/about/`, `${lang}/badge/`, `${lang}/guide/`, `${lang}/new/`);

    for (const guide of GUIDES) {
      await write(`${lang}/guide/${guide.slug}/index.html`, guidePage(catalog, guide, lang));
      pages.push(`${lang}/guide/${guide.slug}/`);
    }

    // Plugin lists, paginated.
    const totalPages = pageCount(catalog.plugins.length);
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
      await write(`${lang}/${listRoute('plugins/', pageNumber)}index.html`, listPage(catalog, lang, { pageNumber }));
      pages.push(`${lang}/${listRoute('plugins/', pageNumber)}`);
    }

    for (const category of CATEGORIES) {
      const count = catalog.plugins.filter((plugin) => plugin.category === category.id).length;
      const categoryPages = pageCount(count);
      for (let pageNumber = 1; pageNumber <= categoryPages; pageNumber += 1) {
        await write(`${lang}/${listRoute(`c/${category.id}/`, pageNumber)}index.html`, listPage(catalog, lang, { category, pageNumber }));
        pages.push(`${lang}/${listRoute(`c/${category.id}/`, pageNumber)}`);
      }
    }

    for (const tag of tags) {
      const tagPages = pageCount(tag.plugins.length);
      for (let pageNumber = 1; pageNumber <= tagPages; pageNumber += 1) {
        const route = listRoute(`t/${tag.slug}/`, pageNumber);
        await write(`${lang}/${route}index.html`, tagPage(catalog, tag, lang, pageNumber));
        pages.push(`${lang}/${route}`);
      }
    }

    for (const plugin of allPlugins) {
      await write(`${lang}/p/${repoSlug(plugin)}/index.html`, detailPage(catalog, plugin, lang, tagSlugs, allPlugins));
      pages.push(`${lang}/p/${repoSlug(plugin)}/`);
    }

    const currentSlugs = new Set(allPlugins.map(repoSlug));
    for (const [fromRaw, toRaw] of Object.entries(REDIRECTS)) {
      const from = normalizeRepoSlug(fromRaw);
      const to = normalizeRepoSlug(toRaw);
      if (from === to) continue;
      if (currentSlugs.has(from)) {
        process.stderr.write(`! redirect source ${from} is still a live page; skipped\n`);
        continue;
      }
      await write(`${lang}/p/${from}/index.html`, redirectPage(lang, to));
    }
  }

  for (const lang of LANGS) {
    await write(`${lang}/feed.xml`, rssFeed(catalog, lang));
    // A second feed for the "what appeared this week" question, newest repository first.
    const created = catalog.plugins
      .filter((plugin) => Number.isFinite(Date.parse(plugin.createdAt ?? '')))
      .sort((left, right) => Date.parse(right.createdAt) - Date.parse(left.createdAt))
      .slice(0, 60);
    await write(`${lang}/new/feed.xml`, rssFeed(catalog, lang, {
      items: created,
      title: `${t(lang).newTitle} · ${t(lang).brand}`,
      description: t(lang).newDescription,
      channelPath: `/${lang}/new/`,
      selfPath: `/${lang}/new/feed.xml`,
      entryDate: (plugin) => plugin.createdAt,
    }));
  }

  for (const lang of LANGS) {
    const rows = allPlugins.map((plugin) => ({
      n: plugin.name,
      t: localized(plugin.title, lang),
      d: summarize(plugin.description, lang, 110),
      k: plugin.topics?.length ? plugin.topics : undefined,
      z: lang === 'zh' ? plugin.searchZh : undefined,
      s: plugin.stars,
      r: repoSlug(plugin),
      c: plugin.category,
      v: plugin.verified,
    }));
    await write(`api/search.${lang}.json`, `${JSON.stringify(rows)}\n`);
  }

  await write('index.html', rootPage(catalog));
  await write('404.html', notFoundPage('zh'));

  // Four sitemaps plus an index, each URL carrying lastmod and hreflang alternates.
  const pluginRoutes = allPlugins.map((plugin) => `p/${repoSlug(plugin)}/`);
  const pluginLastmod = new Map(allPlugins.map((plugin) => {
    const editorialDate = EDITORIAL[repoSlug(plugin)]?.updated;
    const modified = Date.parse(editorialDate ?? '') > Date.parse(plugin.updatedAt ?? '')
      ? editorialDate
      : plugin.updatedAt;
    return [`p/${repoSlug(plugin)}/`, (modified ?? catalog.generatedAt).slice(0, 10)];
  }));
  const contentDates = new Map([
    ['submit/', EDITORIAL_UPDATED],
    ['about/', EDITORIAL_UPDATED],
    ['guide/', EDITORIAL_UPDATED],
    ['guide/picks/', EDITORIAL_UPDATED],
    ...GUIDES.map((guide) => [`guide/${guide.slug}/`, guide.updated ?? EDITORIAL_UPDATED]),
  ]);
  const lastmodFor = (route) => pluginLastmod.get(route) ?? contentDates.get(route) ?? lastmod;
  const categoryRoutes = CATEGORIES.flatMap((category) => {
    const count = catalog.plugins.filter((plugin) => plugin.category === category.id).length;
    return Array.from({ length: pageCount(count) }, (unused, index) => listRoute(`c/${category.id}/`, index + 1));
  });
  const listRoutes = Array.from({ length: pageCount(catalog.plugins.length) }, (unused, index) => listRoute('plugins/', index + 1));
  const indexableTags = tags.filter(shouldIndexTag);
  const tagRoutes = indexableTags.flatMap((tag) =>
    Array.from({ length: pageCount(tag.plugins.length) }, (unused, index) => listRoute(`t/${tag.slug}/`, index + 1)));
  const pageRoutes = ['', 'new/', 'submit/', 'about/', 'badge/', 'guide/', ...GUIDES.map((guide) => `guide/${guide.slug}/`), 'guide/picks/'];
  const pluginEntries = allPlugins.flatMap((plugin) => {
    const route = `p/${repoSlug(plugin)}/`;
    const languages = LANGS.filter((lang) => !shouldNoindex(plugin, lang));
    return languages.map((lang) => sitemapEntry(absolute(lang, route), lastmodFor(route), route, languages));
  });

  await mkdir(resolve(OUT, 'sitemaps'), { recursive: true });
  // The root is the x-default of the home cluster, so it is listed on its own rather
  // than being derived from a {lang}/{route} pair.
  await write('sitemaps/pages.xml', sitemapFile([
    sitemapEntry(`${SITE_URL}/`, lastmodFor(''), ''),
    ...pageRoutes.flatMap((route) => LANGS.map((lang) => sitemapEntry(absolute(lang, route), lastmodFor(route), route))),
  ]));
  await write('sitemaps/categories.xml', sitemapFile([...categoryRoutes, ...listRoutes].flatMap((route) =>
    LANGS.map((lang) => sitemapEntry(absolute(lang, route), lastmodFor(route), route)))));
  await write('sitemaps/plugins.xml', sitemapFile(pluginEntries));
  await write('sitemaps/tags.xml', sitemapFile(tagRoutes.flatMap((route) =>
    LANGS.map((lang) => sitemapEntry(absolute(lang, route), lastmodFor(route), route)))));

  await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${SITE_URL}/sitemaps/pages.xml</loc><lastmod>${lastmod}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemaps/categories.xml</loc><lastmod>${lastmod}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemaps/plugins.xml</loc><lastmod>${lastmod}</lastmod></sitemap>
  <sitemap><loc>${SITE_URL}/sitemaps/tags.xml</loc><lastmod>${lastmod}</lastmod></sitemap>
</sitemapindex>
`);
  await write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);

  await write('CNAME', `${new URL(SITE_URL).host}\n`);
  await write('.nojekyll', '');

  process.stdout.write(`✓ ${pages.length + 2} HTML pages across ${LANGS.length} languages\n`);
  process.stdout.write(`  ${plugins.length} plugins · ${retained.length} retained pages · ${CATEGORIES.length} categories · ${GUIDES.length} guides\n`);
  process.stdout.write(`  sitemap: ${pluginEntries.length} plugin URLs, ${pageRoutes.length * 2 + 1} page URLs, ${tagRoutes.length * 2} tag URLs\n`);
}

await main();
