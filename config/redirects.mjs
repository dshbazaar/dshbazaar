/**
 * Old detail URL -> current detail URL, keyed by `owner/repository`.
 *
 * Add an entry when a repository is renamed, so old links land on the new page instead
 * of a 404. The build emits a small meta-refresh page with a canonical to the target and
 * `noindex` on the old URL. GitHub Pages cannot answer 301, so this is the best available
 * static fallback; a CDN in front can turn these into real redirects later.
 */
export const REDIRECTS = {
  // Duplicate package name: the retained copy is the one the catalog keeps.
  'Lxiayu/DshCockpit': 'zoe1nan/dsh-cockpit',
  'dream12347/dsh-session-manager': 'hkkz9522/dsh-session-manager',
  // Repository renamed; the package name stayed the same.
  'kingcharleslzy-ai/dsh-qwen-studio': 'kingcharleslzy-ai/DSH-Spicy',
  'evolving-foundry/agentbundle': 'ARSI-LAB/agentbundle',
};

/** Normalize a configured slug so a missing or stray leading slash still works. */
export const normalizeRepoSlug = (slug) => String(slug).replace(/^\/+|\/+$/gu, '');
