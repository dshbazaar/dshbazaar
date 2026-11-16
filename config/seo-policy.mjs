/**
 * Indexing policy for the generated site.
 *
 * These defaults trade a little coverage for index quality:
 * - retained pages stay online for old links but leave the sitemap and carry `noindex`;
 * - English detail pages whose description + README are mostly Chinese are kept for
 *   reference, but are not offered to English search results.
 *
 * Set the matching environment variables to override a rule without editing code:
 *   DSH_MARKET_NOINDEX_RETAINED=0
 *   DSH_MARKET_NOINDEX_CHINESE_EN=0
 */
const flag = (name, fallback) => {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') return fallback;
  return !['0', 'false', 'no', 'off'].includes(value.trim().toLowerCase());
};

export const SEO_POLICY = {
  noindexRetained: flag('DSH_MARKET_NOINDEX_RETAINED', true),
  noindexMostlyChineseEnglishPages: flag('DSH_MARKET_NOINDEX_CHINESE_EN', true),
  /** Share of Han characters above which an English page is treated as Chinese content. */
  cjkThreshold: 0.6,
  /** Do not judge a page before it has this much description + README text. */
  minContentChars: 200,
  /** Tag pages below this many plugins stay online but are noindex and leave the sitemap. */
  tagIndexMin: Math.max(3, Number(process.env.DSH_MARKET_TAG_INDEX_MIN ?? 8) || 8),
};
