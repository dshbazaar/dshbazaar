/** Copy-to-clipboard buttons, plus client-side filtering and sorting for the catalog grid. */
(() => {
  const themeToggle = document.querySelector('[data-theme-toggle]');
  if (themeToggle !== null) {
    const sync = () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      themeToggle.textContent = dark ? themeToggle.dataset.lightLabel : themeToggle.dataset.darkLabel;
    };
    sync();
    themeToggle.addEventListener('click', () => {
      const dark = document.documentElement.dataset.theme !== 'dark';
      if (dark) document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      try { localStorage.setItem('dshbazaar-theme', dark ? 'dark' : 'light'); } catch {}
      sync();
    });
  }

  for (const button of document.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '');
      } catch {
        return;
      }
      const label = button.textContent;
      button.textContent = button.dataset.copiedLabel ?? label;
      button.disabled = true;
      setTimeout(() => {
        button.textContent = label;
        button.disabled = false;
      }, 1500);
    });
  }

  // Search page: filter the whole catalog client-side against a slim per-language index.
  const searchPage = document.querySelector('[data-search-page]');
  if (searchPage !== null) {
    const lang = document.documentElement.lang.startsWith('en') ? 'en' : 'zh';
    const input = searchPage.querySelector('[data-search-input]');
    const results = searchPage.querySelector('[data-search-results]');
    const empty = searchPage.querySelector('[data-search-empty]');
    const params = new URLSearchParams(location.search);
    const initial = params.get('q') ?? '';
    if (input !== null) input.value = initial;

    const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // One request per page view; filtering happens in memory after the first keystroke.
    let rowsPromise;
    const loadRows = () => {
      rowsPromise ??= fetch(`/api/search.${lang}.json`).then((response) => response.json());
      return rowsPromise;
    };

    const limit = 60;
    const render = async (query) => {
      const text = query.trim().toLowerCase();
      if (text === '') { results.innerHTML = ''; empty.hidden = true; return; }
      const rows = await loadRows();
      const hits = rows.filter((row) => [row.t, row.d, row.n, row.c].join(' ').toLowerCase().includes(text)).slice(0, limit);
      // Keep literal results first. Fill remaining slots with exact GitHub topics.
      const topic = text.replace(/^#/u, '').replace(/[\s_]+/gu, '-');
      // Allow optional spacing around Han characters in repository descriptions.
      const compact = (value) => value.toLowerCase().replace(/\s+/gu, ' ').replace(/ ?([\u4e00-\u9fff]) ?/gu, '$1');
      const zh = /[\u4e00-\u9fff]/u.test(text) ? compact(text) : '';
      if (topic && hits.length < limit) {
        for (const row of rows) {
          const matches = row.k?.includes(topic) || (zh && row.z && compact(row.z).includes(zh));
          if (matches && !hits.includes(row)) hits.push(row);
          if (hits.length === limit) break;
        }
      }
      results.innerHTML = hits.map((row) => `<a class="card" href="/${lang}/p/${escape(row.r)}/">
  <div class="top"><h3>${escape(row.t)}</h3></div>
  <p class="desc">${escape(row.d)}</p>
  <div class="foot"><span class="cat-tag">${escape(row.c)}</span>${row.v ? '<span class="badge ok">✓</span>' : ''}<span>★ ${Number(row.s) || 0}</span></div>
</a>`).join('');
      empty.hidden = hits.length !== 0;
    };

    if (initial !== '') render(initial);
    let timer;
    input?.addEventListener('input', (event) => {
      clearTimeout(timer);
      timer = setTimeout(() => render(event.target.value), 120);
    });
  }

  const grid = document.querySelector('[data-grid]');
  if (grid === null) return;

  const cards = [...grid.querySelectorAll('[data-card]')];
  const search = document.querySelector('[data-search]');
  const sort = document.querySelector('[data-sort]');
  const verified = document.querySelector('[data-verified]');
  const empty = document.querySelector('[data-empty]');
  const count = document.querySelector('[data-count]');

  const params = new URLSearchParams(location.search);
  if (params.get('q') !== null && search !== null) search.value = params.get('q');

  const apply = () => {
    const query = (search?.value ?? '').trim().toLowerCase();
    let shown = 0;
    for (const card of cards) {
      const matchesText = query === '' || (card.dataset.search ?? '').includes(query);
      const matchesVerified = verified === null || !verified.checked || card.dataset.verified === 'true';
      const visible = matchesText && matchesVerified;
      card.hidden = !visible;
      if (visible) shown += 1;
    }

    if (sort !== null) {
      const mode = sort.value;
      const sorted = [...cards].sort((left, right) => {
        if (mode === 'name') return (left.dataset.name ?? '').localeCompare(right.dataset.name ?? '');
        if (mode === 'updated') return Number(right.dataset.updated ?? 0) - Number(left.dataset.updated ?? 0);
        return Number(right.dataset.stars ?? 0) - Number(left.dataset.stars ?? 0);
      });
      for (const card of sorted) grid.append(card);
    }

    if (empty !== null) empty.hidden = shown !== 0;
    if (count !== null) count.textContent = String(shown);
  };

  search?.addEventListener('input', apply);
  sort?.addEventListener('change', apply);
  verified?.addEventListener('change', apply);
  apply();
})();
