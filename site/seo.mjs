/** Shared SEO head: canonical, hreflang, Open Graph, Twitter and structured data. */
import { escapeHtml } from './layout.mjs';

export const SITE_NAME = 'DSHBazaar';
export const SITE_NAME_ZH = 'DSH 插件市场';
export const SITE_NAME_EN = 'DSH Plugin Market';
export const LANGS = ['zh', 'en'];
export const LOCALES = { zh: 'zh_CN', en: 'en_US' };
export const HTML_LANG = { zh: 'zh-CN', en: 'en' };

export const url = (lang, route, siteUrl) => `${siteUrl}/${lang}/${route === '' ? '' : route}`;

/** Every indexed language's URL for one route, plus x-default, as hreflang alternates. */
export function alternates(route, siteUrl, languages = LANGS) {
  const links = languages.map((lang) => ({
    hreflang: lang === 'zh' ? 'zh-CN' : 'en',
    href: url(lang, route, siteUrl),
  }));
  if (languages.length > 0) {
    const fallback = languages.includes('zh') ? 'zh' : languages[0];
    // The site root is the language selector, so it is the x-default of the home route.
    // Every other route has no selector and falls back to the default language version.
    links.push({ hreflang: 'x-default', href: route === '' ? `${siteUrl}/` : url(fallback, route, siteUrl) });
  }
  return links;
}

function jsonLdScript(value) {
  return `<script type="application/ld+json">${JSON.stringify(value).replaceAll('</', '<\\/')}</script>`;
}

/** Keep only timestamps a crawler can parse; omit everything else instead of emitting "Invalid Date". */
function isoDate(value) {
  const time = Date.parse(value ?? '');
  return Number.isFinite(time) ? new Date(time).toISOString() : undefined;
}

export function head({
  lang,
  route,
  title,
  description,
  siteUrl,
  type = 'website',
  image,
  imageAlt,
  publishedTime,
  modifiedTime,
  jsonLd = [],
  noindex = false,
  alternateLangs = LANGS,
  canonical,
  alternateLinks,
}) {
  const canonicalUrl = canonical ?? url(lang, route, siteUrl);
  const ogImage = image ?? `${siteUrl}/assets/og.png`;
  const other = lang === 'zh' ? 'en' : 'zh';
  const robots = noindex
    ? 'noindex,follow'
    : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
  const published = isoDate(publishedTime);
  const modified = isoDate(modifiedTime);
  // The Organization is small and repeated on every page so `publisher` references resolve
  // even when a crawler lands on a detail page first.
  const structuredData = [
    organizationJsonLd(siteUrl),
    ...jsonLd.filter((value) => value?.['@type'] !== 'Organization'),
  ];
  const blocks = [
    ...(alternateLinks ?? alternates(route, siteUrl, alternateLangs)).map(
      (alternate) => `<link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeHtml(alternate.href)}">`,
    ),
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}">`,
    `<link rel="alternate" type="application/rss+xml" title="${escapeHtml(`${SITE_NAME} · ${lang === 'zh' ? '最近更新' : 'recently updated'}`)}" href="${siteUrl}/${lang}/feed.xml">`,
    `<link rel="alternate" type="application/json" href="${siteUrl}/api/index.json" title="DSH market index">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:locale" content="${LOCALES[lang]}">`,
    `<meta property="og:locale:alternate" content="${LOCALES[other]}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}">`,
    '<meta property="og:image:type" content="image/png">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt ?? `${title} — ${SITE_NAME}`)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt ?? `${title} — ${SITE_NAME}`)}">`,
    ...(type !== 'article' || published === undefined ? [] : [`<meta property="article:published_time" content="${published}">`]),
    ...(type !== 'article' || modified === undefined ? [] : [`<meta property="article:modified_time" content="${modified}">`]),
    `<meta name="robots" content="${robots}">`,
    ...structuredData.map(jsonLdScript),
  ];
  return blocks.join('\n');
}

export function breadcrumbJsonLd(items, siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function organizationJsonLd(siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: SITE_NAME,
    alternateName: SITE_NAME_ZH,
    url: `${siteUrl}/`,
    logo: { '@type': 'ImageObject', url: `${siteUrl}/assets/logo.png`, width: 512, height: 512 },
    sameAs: ['https://github.com/dshbazaar/dshbazaar'],
  };
}

export function websiteJsonLd(lang, siteUrl, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: SITE_NAME,
    alternateName: lang === 'zh' ? SITE_NAME_ZH : SITE_NAME_EN,
    url: `${siteUrl}/${lang}/`,
    description,
    inLanguage: HTML_LANG[lang],
    publisher: { '@id': `${siteUrl}/#organization` },
    sameAs: ['https://github.com/dshbazaar/dshbazaar'],
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/${lang}/search/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function softwareJsonLd(plugin, lang, siteUrl, name, description) {
  const pageUrl = `${siteUrl}/${lang}/p/${plugin.repoUrl.replace(/^https:\/\/github\.com\//u, '')}/`;
  const published = isoDate(plugin.createdAt);
  const modified = isoDate(plugin.updatedAt);
  const authorUrl = plugin.author === undefined ? undefined : `https://github.com/${plugin.author}`;
  const npmUrl = plugin.sourceType === 'npm' && typeof plugin.packageName === 'string'
    ? `https://www.npmjs.com/package/${plugin.packageName}`
    : undefined;
  const sameAs = [...new Set([plugin.repoUrl, plugin.homepage].filter((value) => typeof value === 'string' && value !== ''))];
  const license = typeof plugin.license === 'string' && /^[A-Za-z0-9.+-]+$/u.test(plugin.license)
    ? `https://spdx.org/licenses/${plugin.license}.html`
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${pageUrl}#software`,
    name,
    description,
    url: pageUrl,
    applicationCategory: 'DeveloperApplication',
    applicationSubCategory: 'DeepSeek Harness plugin',
    operatingSystem: 'macOS, Windows, Linux',
    ...(typeof plugin.version === 'string' && plugin.version !== '' ? { softwareVersion: plugin.version } : {}),
    image: `${siteUrl}/assets/og.png`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    ...(plugin.author === undefined
      ? {}
      : { author: { '@type': 'Person', name: plugin.author, ...(authorUrl === undefined ? {} : { url: authorUrl }) } }),
    ...(sameAs.length === 0 ? {} : { sameAs }),
    ...(license === undefined ? {} : { license }),
    ...(Array.isArray(plugin.topics) && plugin.topics.length > 0 ? { keywords: plugin.topics.join(', ') } : {}),
    ...(typeof plugin.dshTarget === 'string' && plugin.dshTarget !== ''
      ? { softwareRequirements: `DSH ${plugin.dshTarget}` }
      : {}),
    ...(npmUrl === undefined
      ? (typeof plugin.repoUrl === 'string' ? { installUrl: plugin.repoUrl } : {})
      : { installUrl: npmUrl }),
    softwareHelp: `${siteUrl}/${lang}/guide/install/`,
    isAccessibleForFree: true,
    inLanguage: HTML_LANG[lang],
    ...(published === undefined ? {} : { datePublished: published }),
    ...(modified === undefined ? {} : { dateModified: modified }),
  };
}

export function techArticleJsonLd({ lang, siteUrl, route, title, description, published, modified }) {
  const pageUrl = `${siteUrl}/${lang}/${route}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${pageUrl}#article`,
    headline: title,
    description,
    inLanguage: HTML_LANG[lang],
    ...(isoDate(published) === undefined ? {} : { datePublished: isoDate(published) }),
    ...(isoDate(modified) === undefined ? {} : { dateModified: isoDate(modified) }),
    author: { '@type': 'Organization', name: SITE_NAME, url: `${siteUrl}/` },
    publisher: { '@id': `${siteUrl}/#organization` },
    image: `${siteUrl}/assets/og.png`,
    mainEntityOfPage: { '@id': pageUrl },
    isPartOf: { '@id': `${siteUrl}/#website` },
  };
}
