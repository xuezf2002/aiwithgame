import {
  articleHref,
  escapeHTML,
  formatDate,
  initImageFallbacks,
  loadArticles,
  loadGames,
  loadSite,
  pad2,
  safeUrl,
} from './data.js';
import {
  applyI18n,
  initI18n,
  label,
  onLocaleChange,
  pick,
  t,
} from './i18n.js';
import { initChrome, initReveal, renderTicker } from './ui.js';

initI18n();
initChrome();

const state = { site: null, articles: [], games: [] };

function mediaMarkup(article, { eager = false } = {}) {
  const cover = safeUrl(article.cover);
  const fallbackLabel = escapeHTML(label('cat', article.category) || 'SIGNAL');
  const img = cover
    ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(pick(article.title))}" ${
        eager ? 'loading="eager"' : 'loading="lazy"'
      } decoding="async" />`
    : '';
  return `<div class="story-media ${cover ? '' : 'media--error'}" data-fallback="${fallbackLabel}">${img}<span class="story-index">${pad2(
    article._index,
  )}</span></div>`;
}

function metaMarkup(article, { withAuthor = false } = {}) {
  return `<div class="meta">
            <span class="cat">${escapeHTML(label('cat', article.category))}</span>
            <span class="dot"></span>
            <time datetime="${escapeHTML(article.date || '')}">${formatDate(article.date)}</time>
            ${
              withAuthor && article.author
                ? `<span class="dot"></span><span>${escapeHTML(article.author)}</span>`
                : ''
            }
            ${
              article.read_time
                ? `<span class="dot"></span><span>${escapeHTML(article.read_time)}</span>`
                : ''
            }
          </div>`;
}

function storyCard(article) {
  return `
    <article class="story" data-category="${escapeHTML(article.category || '')}" data-reveal>
      <a class="story-link" href="${articleHref(article.id)}">
        ${mediaMarkup(article)}
        <div class="story-body">
          ${metaMarkup(article)}
          <h3 class="story-title">${escapeHTML(pick(article.title))}</h3>
          <p class="story-excerpt">${escapeHTML(pick(article.excerpt) || '')}</p>
          <span class="story-read">${t('story.read')} <span class="arrow">→</span></span>
        </div>
      </a>
    </article>`;
}

function featuredCard(article) {
  return `
    <article class="story story-featured" data-category="${escapeHTML(article.category || '')}" data-reveal>
      <a class="story-link" href="${articleHref(article.id)}">
        ${mediaMarkup(article, { eager: true })}
        <div class="story-body">
          <span class="story-tag">${escapeHTML(t('story.featured'))}</span>
          ${metaMarkup(article, { withAuthor: true })}
          <h3 class="story-title">${escapeHTML(pick(article.title))}</h3>
          <p class="story-excerpt">${escapeHTML(pick(article.excerpt) || '')}</p>
          <span class="story-read">${t('story.read')} <span class="arrow">→</span></span>
        </div>
      </a>
    </article>`;
}

function applySiteSettings(site) {
  if (!site) return;

  const pairs = [
    ['[data-site="site_name"]', pick(site.site_name)],
    ['[data-site="tagline"]', pick(site.tagline)],
    ['[data-site="hero_kicker"]', pick(site.hero_kicker)],
    ['[data-site="hero_line_1"]', pick(site.hero_line_1)],
    ['[data-site="hero_line_2"]', pick(site.hero_line_2)],
    ['[data-site="hero_emphasis"]', pick(site.hero_emphasis)],
    ['[data-site="hero_note"]', pick(site.hero_note)],
    ['[data-site="footer_note"]', pick(site.footer_note)],
  ];

  pairs.forEach(([selector, value]) => {
    if (!value) return;
    document.querySelectorAll(selector).forEach((node) => {
      node.textContent = value;
    });
  });

  const siteName = pick(site.site_name);
  const tagline = pick(site.tagline);
  if (siteName || tagline) {
    document.title = [siteName, tagline].filter(Boolean).join(' — ');
  }

  const description = pick(site.description);
  if (description) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
  }

  const stats = document.querySelector('[data-stats]');
  if (stats && Array.isArray(site.stats) && site.stats.length) {
    stats.innerHTML = site.stats
      .map(
        (item) => `
        <div class="hero-stat">
          <div class="value">${escapeHTML(item.value || '')}</div>
          <div class="label">${escapeHTML(pick(item.label))}</div>
        </div>`,
      )
      .join('');
  }

  document.querySelectorAll('[data-social]').forEach((container) => {
    if (!Array.isArray(site.social)) return;
    container.innerHTML = site.social
      .map((item) => {
        const href = safeUrl(item.url, { mailto: true });
        if (!href) return '';
        return `<a href="${escapeHTML(href)}" rel="noopener">${escapeHTML(pick(item.label))} ↗</a>`;
      })
      .join('');
  });
}

function renderSignalPanel(articles) {
  if (!articles.length) return;
  const featured = articles[0];
  const index = document.querySelector('[data-signal-number]');
  const title = document.querySelector('[data-signal-title]');
  const date = document.querySelector('[data-signal-date]');
  const list = document.querySelector('[data-signal-list]');

  if (index) index.textContent = pad2(featured._index);
  if (title) {
    title.textContent = pick(featured.title);
    title.setAttribute('href', articleHref(featured.id));
  }
  if (date) date.textContent = formatDate(featured.date);
  if (list) {
    list.innerHTML = articles
      .slice(1, 4)
      .map(
        (article) => `
        <a href="${articleHref(article.id)}">
          <span class="idx">${pad2(article._index)}</span>
          <span>${escapeHTML(pick(article.title))}</span>
        </a>`,
      )
      .join('');
  }
}

function updateCount(visible) {
  const count = document.querySelector('[data-count]');
  if (!count) return;
  const total = document.querySelectorAll('[data-feed] .story').length;
  count.innerHTML = `<b>${pad2(visible)}</b> / ${pad2(total)} SIGNALS`;
}

function renderFilters(articles) {
  const bar = document.querySelector('[data-filters]');
  if (!bar) return;

  const categories = [...new Set(articles.map((article) => article.category).filter(Boolean))];
  bar.innerHTML = [
    `<button class="chip is-active" type="button" data-filter="all">${escapeHTML(t('filter.all'))}</button>`,
    ...categories.map(
      (category) =>
        `<button class="chip" type="button" data-filter="${escapeHTML(category)}">${escapeHTML(
          label('cat', category),
        )}</button>`,
    ),
  ].join('');

  updateCount(articles.length);

  if (bar.dataset.bound === 'true') return;
  bar.dataset.bound = 'true';

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    const filter = button.dataset.filter;
    bar.querySelectorAll('.chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip === button);
    });

    let visible = 0;
    document.querySelectorAll('[data-feed] .story').forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });

    const empty = document.querySelector('[data-empty]');
    if (empty) empty.hidden = visible !== 0;

    updateCount(visible);
  });
}

function indexIsFeatured(article) {
  return article._featured;
}

function renderFeed(articles) {
  const feed = document.querySelector('[data-feed]');
  if (!feed) return;

  if (!articles.length) {
    feed.innerHTML = '';
    const empty = document.querySelector('[data-empty]');
    if (empty) empty.hidden = false;
    return;
  }

  feed.innerHTML = articles
    .map((article) => (indexIsFeatured(article) ? featuredCard(article) : storyCard(article)))
    .join('');

  initImageFallbacks(feed);
  renderFilters(articles);
  initReveal(feed);
}

function renderArcade(games) {
  const grid = document.querySelector('[data-arcade-grid]');
  if (!grid) return;

  if (!games.length) {
    grid.innerHTML = `<div class="state"><strong>${escapeHTML(
      t('arcade.prepTitle'),
    )}</strong><p>${escapeHTML(t('arcade.prepText'))}</p></div>`;
    return;
  }

  const chosen = [...games]
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .slice(0, 3);

  grid.innerHTML = chosen
    .map((game, index) => {
      const cover = safeUrl(game.cover);
      const fallbackLabel = escapeHTML(label('gcat', game.category) || 'GAME');
      return `
      <a class="mini-game" href="game.html?slug=${encodeURIComponent(game.id)}" data-reveal>
        <div class="mini-media ${cover ? '' : 'media--error'}" data-fallback="${fallbackLabel}">
          ${
            cover
              ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(
                  pick(game.title),
                )}" loading="lazy" decoding="async" />`
              : ''
          }
          <span class="mini-index">P${index + 1}</span>
        </div>
        <div class="mini-body">
          <div>
            <div class="mini-title">${escapeHTML(pick(game.title))}</div>
            <div class="mini-sub">${escapeHTML(game.subtitle || 'ARCADE')}</div>
          </div>
          <span class="mini-play" aria-hidden="true">▶</span>
        </div>
      </a>`;
    })
    .join('');

  const count = document.querySelector('[data-game-count]');
  if (count) count.textContent = pad2(games.length);

  initImageFallbacks(grid);
  initReveal(grid);
}

function renderAll() {
  applySiteSettings(state.site);
  renderTicker(state.articles, t('ticker.live'));
  renderSignalPanel(state.articles);
  renderFeed(state.articles);
  renderArcade(state.games);
}

async function main() {
  const [siteResult, articlesResult, gamesResult] = await Promise.allSettled([
    loadSite(),
    loadArticles(),
    loadGames(),
  ]);

  state.site = siteResult.status === 'fulfilled' ? siteResult.value : null;
  let articles = articlesResult.status === 'fulfilled' ? articlesResult.value : [];
  const games = gamesResult.status === 'fulfilled' ? gamesResult.value : [];

  if (Array.isArray(articles)) {
    articles = [...articles].sort((a, b) =>
      String(b.date || '').localeCompare(String(a.date || '')),
    );
    const featuredIndex = Math.max(
      0,
      articles.findIndex((article) => article.featured),
    );
    if (articles.length) {
      const [featured] = articles.splice(featuredIndex, 1);
      featured._featured = true;
      articles.unshift(featured);
    }
  } else {
    articles = [];
  }

  state.articles = articles.map((article, index) => ({ ...article, _index: index + 1 }));
  state.games = Array.isArray(games) ? games : [];

  renderAll();
  initReveal();

  if (articlesResult.status !== 'fulfilled') {
    const feed = document.querySelector('[data-feed]');
    const empty = document.querySelector('[data-empty]');
    if (feed) feed.innerHTML = '';
    if (empty) {
      empty.hidden = false;
      empty.innerHTML = `<strong>${escapeHTML(t('feed.errorTitle'))}</strong><p>${escapeHTML(
        t('feed.errorText'),
      )}</p>`;
    }
  }

  onLocaleChange(() => {
    applyI18n();
    renderAll();
  });
}

main().catch((error) => {
  console.error('[signal-lab] home failed', error);
});