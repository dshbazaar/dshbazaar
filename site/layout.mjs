/** HTML shell, shared fragments and formatting helpers for the static catalog. */
import { t, format } from './i18n.mjs';
import { categoryById } from '../config/categories.mjs';

export const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const fmtNumber = (value) =>
  new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value ?? 0);

export const fmtDate = (iso) => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
};

/** Localized text of a catalog field ({ zh, en } or a plain string). */
export const localized = (value, lang) => {
  if (value === undefined || value === null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.en ?? Object.values(value)[0] ?? '';
};

export function repoSlug(plugin) {
  const match = /^https:\/\/github\.com\/([^/]+)\/([^/]+)/u.exec(plugin.repoUrl ?? '');
  return match === null ? plugin.name.replaceAll('/', '-') : `${match[1]}/${match[2]}`;
}

export const pluginPath = (plugin, lang) => `/${lang}/p/${repoSlug(plugin)}/`;

/**
 * A plugin description on the English side is often the repository's own Chinese text —
 * the catalog has no translated copy for those. Mark it so the language signal on the
 * page stays honest instead of letting Han characters pass as English.
 */
const CJK = /[\u3400-\u9fff]/u;

function header({ lang, active, route = '' }) {
  const s = t(lang);
  const other = s.otherLang;
  const otherHref = `/${other}/${route}`;
  const otherLangTag = other === 'zh' ? 'zh-CN' : 'en';
  const nav = [
    ['plugins', `/${lang}/plugins/`],
    ['guides', `/${lang}/guide/`],
    ['submit', `/${lang}/submit/`],
    ['about', `/${lang}/about/`],
  ];
  return `<header class="site"><div class="wrap bar">
  <a class="brand" href="/${lang}/"><span class="dot"></span>${escapeHtml(s.brand)}<span class="sub">${escapeHtml(s.tagline)}</span></a>
  <nav class="main">
    ${nav.map(([key, href]) => `<a href="${href}"${active === key ? ' style="color:var(--text)"' : ''}>${escapeHtml(s.nav[key])}</a>`).join('\n    ')}
    <button class="theme-toggle" type="button" data-theme-toggle data-dark-label="${escapeHtml(s.themeToDark)}" data-light-label="${escapeHtml(s.themeToLight)}">${escapeHtml(s.themeToDark)}</button>
    <a class="lang" href="${escapeHtml(otherHref)}" hreflang="${otherLangTag}" lang="${otherLangTag}">${escapeHtml(s.langLabel === '中文' ? 'EN' : '中文')}</a>
  </nav>
</div></header>`;
}

function footer({ lang, generatedAt }) {
  const s = t(lang);
  return `<footer class="site"><div class="wrap row">
  <div>${escapeHtml(s.footerNote)} · <a href="/${lang}/new/">${escapeHtml(s.newNav)}</a> · <a href="https://github.com/dshbazaar/dshbazaar" rel="noopener">GitHub</a> · <a href="/${lang}/feed.xml">RSS</a></div>
  <div>${escapeHtml(s.generated)} ${escapeHtml(fmtDate(generatedAt))} · <a href="/api/index.json">index.json</a></div>
</div></footer>`;
}

export function page({ lang, site, title, description, body, active, route = '', generatedAt, headExtra = '', appendBrand = true }) {
  const s = t(lang);
  const branded = title === undefined ? undefined : `${title} · ${s.brand}`;
  const fullTitle = title === undefined
    ? `${s.brand} · ${s.tagline}`
    : appendBrand && branded.length <= 70 ? branded : title;
  return `<!doctype html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(fullTitle)}</title>
<meta name="description" content="${escapeHtml(description ?? s.heroBody)}">
<meta name="theme-color" content="#f5f3ee">
<script>try{var q=new URLSearchParams(location.search).get('theme');var s=q||localStorage.getItem('dshbazaar-theme');if(s==='dark')document.documentElement.dataset.theme='dark';}catch(e){}</script>
<link rel="preconnect" href="https://avatars.githubusercontent.com" crossorigin>
<link rel="dns-prefetch" href="https://avatars.githubusercontent.com">
<link rel="stylesheet" href="/assets/style.css">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/logo.png">
${headExtra}
</head>
<body>
${header({ lang, active, route })}
<main>
${body}
</main>
${footer({ lang, site, generatedAt })}
<script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

export function card(plugin, lang, description) {
  const s = t(lang);
  const category = categoryById(plugin.category);
  const desc = description ?? localized(plugin.description, lang);
  return `<a class="card" href="${pluginPath(plugin, lang)}">
  <div class="top">
    ${plugin.iconUrl ? `<img class="avatar" src="${escapeHtml(plugin.iconUrl)}" alt="" width="26" height="26" loading="lazy" decoding="async">` : ''}
    <h3>${escapeHtml(localized(plugin.title, lang))}</h3>
  </div>
  <p class="desc"${lang === 'en' && CJK.test(desc) ? ' lang="zh-CN"' : ''}>${escapeHtml(desc)}</p>
  <div class="foot">
    <span class="cat-tag">${escapeHtml(localized(category.title, lang))}</span>
    <span>${escapeHtml(plugin.author ?? '')}</span>
    <span>★ ${fmtNumber(plugin.stars)}</span>
    ${plugin.verified ? `<span class="badge ok">${escapeHtml(s.verified)}</span>` : ''}
  </div>
</a>`;
}

export function searchForm(lang, value = '') {
  const s = t(lang);
  return `<form class="search" action="/${lang}/search/" method="get">
  <input type="search" name="q" value="${escapeHtml(value)}" placeholder="${escapeHtml(s.searchPlaceholder)}" aria-label="${escapeHtml(s.searchPlaceholder)}">
  <button type="submit">${lang === 'zh' ? '搜索' : 'Search'}</button>
</form>`;
}

export function stat(value, label) {
  return `<div class="stat"><div class="n">${escapeHtml(value)}</div><div class="k">${escapeHtml(label)}</div></div>`;
}

/** The install panel shown on the home page: a copyable command plus the index alternative. */
export function installPanel(lang, { command, indexUrl }) {
  const s = t(lang);
  return `<section class="block install"><div class="wrap">
  <div class="install-card">
    <div class="install-main">
      <h2>${escapeHtml(s.installPanelTitle)}</h2>
      <p>${escapeHtml(s.installPanelBody)}</p>
      <div class="install-command">
        <pre class="code"><span class="p">$</span> ${escapeHtml(command)}</pre>
        <button class="copy" type="button" data-copy="${escapeHtml(command)}" data-copied-label="${escapeHtml(s.copied)}">${escapeHtml(s.copy)}</button>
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


/** Two-sentence summary for list cards; detail pages keep the full text. */
export function summarize(value, lang, max = 120) {
  const text = String(localized(value, lang) ?? '')
    .replace(/\s+/gu, ' ')
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('. '), cut.lastIndexOf('；'), cut.lastIndexOf('; '));
  return `${(stop > max * 0.5 ? cut.slice(0, stop) : cut).trim()}…`;
}

/** Breadcrumb trail plus its structured data. */
export function breadcrumbs(items) {
  const trail = items
    .map((item, index) => (index === items.length - 1
      ? `<span aria-current="page">${escapeHtml(item.name)}</span>`
      : `<a href="${escapeHtml(item.href)}">${escapeHtml(item.name)}</a>`))
    .join('<span class="sep">/</span>');
  return `<nav class="crumbs" aria-label="Breadcrumb">${trail}</nav>`;
}

/** Page links for one paginated list. */
export function pagination({ lang, basePath, page, total, s }) {
  if (total <= 1) return '';
  const href = (n) => (n === 1 ? basePath : `${basePath}${n}/`);
  const parts = [];
  if (page > 1) parts.push(`<a rel="prev" href="${href(page - 1)}">← ${escapeHtml(s.prev)}</a>`);
  parts.push(`<span class="current">${escapeHtml(format(s.pageOf, { n: page, total }))}</span>`);
  if (page < total) parts.push(`<a rel="next" href="${href(page + 1)}">${escapeHtml(s.next)} →</a>`);
  return `<nav class="pager" aria-label="${escapeHtml(s.pagination)}">${parts.join('')}</nav>`;
}
