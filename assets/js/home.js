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
import { initChrome, initReveal, renderTicker } from './ui.js';

initChrome();

function mediaMarkup(article, { eager = false } = {}) {
  const cover = safeUrl(article.cover);
  const label = escapeHTML(article.category || '情报');
  const img = cover
    ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(article.title)}" ${
        eager ? 'loading="eager"' : 'loading="lazy"'
      } decoding="async" />`
    : '';
  return `<div class="story-media ${cover ? '' : 'media--error'}" data-fallback="${label}">${img}<span class="story-index">${pad2(
    article._index,
  )}</span></div>`;
}

function storyCard(article) {
  return `
    <article class="story" data-category="${escapeHTML(article.category || '')}" data-reveal>
      <a class="story-link" href="${articleHref(article.id)}">
        ${mediaMarkup(article)}
        <div class="story-body">
          <div class="meta">
            <span class="cat">${escapeHTML(article.category || '情报')}</span>
            <span class="dot"></span>
            <time datetime="${escapeHTML(article.date || '')}">${formatDate(article.date)}</time>
            ${
              article.read_time
                ? `<span class="dot"></span><span>${escapeHTML(article.read_time)}</span>`
                : ''
            }
          </div>
          <h3 class="story-title">${escapeHTML(article.title)}</h3>
          <p class="story-excerpt">${escapeHTML(article.excerpt || '')}</p>
          <span class="story-read">阅读全文 <span class="arrow">→</span></span>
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
          <span class="story-tag">主推 / FEATURED</span>
          <div class="meta">
            <span class="cat">${escapeHTML(article.category || '情报')}</span>
            <span class="dot"></span>
            <time datetime="${escapeHTML(article.date || '')}">${formatDate(article.date)}</time>
            ${
              article.author
                ? `<span class="dot"></span><span>${escapeHTML(article.author)}</span>`
                : ''
            }
            ${
              article.read_time
                ? `<span class="dot"></span><span>${escapeHTML(article.read_time)}</span>`
                : ''
            }
          </div>
          <h3 class="story-title">${escapeHTML(article.title)}</h3>
          <p class="story-excerpt">${escapeHTML(article.excerpt || '')}</p>
          <span class="story-read">阅读全文 <span class="arrow">→</span></span>
        </div>
      </a>
    </article>`;
}

function applySiteSettings(site) {
  if (!site) return;

  const pairs = [
    ['[data-site="site_name"]', site.site_name],
    ['[data-site="tagline"]', site.tagline],
    ['[data-site="hero_kicker"]', site.hero_kicker],
    ['[data-site="hero_line_1"]', site.hero_line_1],
    ['[data-site="hero_line_2"]', site.hero_line_2],
    ['[data-site="hero_emphasis"]', site.hero_emphasis],
    ['[data-site="hero_note"]', site.hero_note],
    ['[data-site="footer_note"]', site.footer_note],
  ];

  pairs.forEach(([selector, value]) => {
    if (!value) return;
    document.querySelectorAll(selector).forEach((node) => {
      node.textContent = value;
    });
  });

  if (site.description) {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', site.description);
  }

  const stats = document.querySelector('[data-stats]');
  if (stats && Array.isArray(site.stats) && site.stats.length) {
    stats.innerHTML = site.stats
      .map(
        (item) => `
        <div class="hero-stat">
          <div class="value">${escapeHTML(item.value || '')}</div>
          <div class="label">${escapeHTML(item.label || '')}</div>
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
        return `<a href="${escapeHTML(href)}" rel="noopener">${escapeHTML(item.label || '')} ↗</a>`;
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
    title.textContent = featured.title;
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
          <span>${escapeHTML(article.title)}</span>
        </a>`,
      )
      .join('');
  }
}

function renderFilters(articles) {
  const bar = document.querySelector('[data-filters]');
  const count = document.querySelector('[data-count]');
  if (!bar) return;

  const categories = [...new Set(articles.map((article) => article.category).filter(Boolean))];
  bar.innerHTML = [
    `<button class="chip is-active" type="button" data-filter="all">全部</button>`,
    ...categories.map(
      (category) =>
        `<button class="chip" type="button" data-filter="${escapeHTML(category)}">${escapeHTML(
          category,
        )}</button>`,
    ),
  ].join('');

  const updateCount = (visible) => {
    if (!count) return;
    count.innerHTML = `<b>${pad2(visible)}</b> / ${pad2(articles.length)} SIGNALS`;
  };

  updateCount(articles.length);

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
    .map((article, index) => ({ ...article, _index: index + 1 }))
    .map((article) => (indexIsFeatured(article) ? featuredCard(article) : storyCard(article)))
    .join('');

  initImageFallbacks(feed);
  renderFilters(articles.map((article, index) => ({ ...article, _index: index + 1 })));
  initReveal(feed);
}

function indexIsFeatured(article) {
  return article._featured;
}

function renderArcade(games) {
  const grid = document.querySelector('[data-arcade-grid]');
  if (!grid) return;

  if (!games.length) {
    grid.innerHTML = '<div class="state"><strong>街机厅正在准备中</strong><p>游戏数据暂时无法加载。</p></div>';
    return;
  }

  const chosen = [...games].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))).slice(0, 3);

  grid.innerHTML = chosen
    .map((game, index) => {
      const cover = safeUrl(game.cover);
      const label = escapeHTML(game.category || '游戏');
      return `
      <a class="mini-game" href="game.html?slug=${encodeURIComponent(game.id)}" data-reveal>
        <div class="mini-media ${cover ? '' : 'media--error'}" data-fallback="${label}">
          ${
            cover
              ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(game.title)}" loading="lazy" decoding="async" />`
              : ''
          }
          <span class="mini-index">P${index + 1}</span>
        </div>
        <div class="mini-body">
          <div>
            <div class="mini-title">${escapeHTML(game.title)}</div>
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

async function main() {
  const [siteResult, articlesResult, gamesResult] = await Promise.allSettled([
    loadSite(),
    loadArticles(),
    loadGames(),
  ]);

  const site = siteResult.status === 'fulfilled' ? siteResult.value : null;
  let articles = articlesResult.status === 'fulfilled' ? articlesResult.value : [];
  const games = gamesResult.status === 'fulfilled' ? gamesResult.value : [];

  applySiteSettings(site);

  if (Array.isArray(articles)) {
    articles = [...articles].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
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

  const withIndex = articles.map((article, index) => ({ ...article, _index: index + 1 }));

  renderTicker(withIndex);
  renderSignalPanel(withIndex);
  renderFeed(withIndex);
  renderArcade(Array.isArray(games) ? games : []);

  if (!articlesResult || articlesResult.status !== 'fulfilled') {
    const feed = document.querySelector('[data-feed]');
    const empty = document.querySelector('[data-empty]');
    if (feed) feed.innerHTML = '';
    if (empty) {
      empty.hidden = false;
      empty.innerHTML =
        '<strong>情报加载失败</strong><p>请通过本地服务器打开本站（而不是直接双击 HTML 文件），或检查 data/articles.json 是否正常。</p>';
    }
  }

  initReveal();
}

main().catch((error) => {
  console.error('[signal-lab] home failed', error);
});