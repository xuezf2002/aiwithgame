import {
  escapeHTML,
  initImageFallbacks,
  loadArticles,
  loadGames,
  pad2,
  safeUrl,
} from './data.js';
import { initChrome, initReveal, renderTicker } from './ui.js';

initChrome();

function gameCard(game, index) {
  const cover = safeUrl(game.cover);
  const label = escapeHTML(game.category || '游戏');
  const tags = (game.tags || [])
    .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
    .join('');

  return `
    <a class="game-card" href="game.html?slug=${encodeURIComponent(game.id)}"
       data-category="${escapeHTML(game.category || '')}" data-reveal>
      <div class="game-media ${cover ? '' : 'media--error'}" data-fallback="${label}">
        ${
          cover
            ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(game.title)}" loading="lazy" decoding="async" />`
            : ''
        }
        <span class="game-index">P${pad2(index + 1)}</span>
        ${game.difficulty ? `<span class="game-badge">${escapeHTML(game.difficulty)}</span>` : ''}
      </div>
      <div class="game-body">
        <h2 class="game-title">${escapeHTML(game.title)}</h2>
        <div class="game-sub">${escapeHTML(game.subtitle || 'ARCADE')}</div>
        <p class="game-desc">${escapeHTML(game.description || '')}</p>
        <div class="game-tags">${tags}</div>
        <div class="game-foot">
          <span>${escapeHTML(game.category || '街机')} · ${escapeHTML(game.players || '单人')}</span>
          <span class="play">开始游戏 <span aria-hidden="true">→</span></span>
        </div>
      </div>
    </a>`;
}

function setupFilters(games) {
  const bar = document.querySelector('[data-filters]');
  const count = document.querySelector('[data-count]');
  if (!bar) return;

  const categories = [...new Set(games.map((game) => game.category).filter(Boolean))];

  bar.innerHTML = [
    '<button class="chip is-active" type="button" data-filter="all">全部</button>',
    ...categories.map(
      (category) =>
        `<button class="chip" type="button" data-filter="${escapeHTML(category)}">${escapeHTML(
          category,
        )}</button>`,
    ),
  ].join('');

  const updateCount = (visible) => {
    if (!count) return;
    count.innerHTML = `<b>${pad2(visible)}</b> / ${pad2(games.length)} GAMES`;
  };

  updateCount(games.length);

  bar.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    const filter = button.dataset.filter;
    bar.querySelectorAll('.chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip === button);
    });

    let visible = 0;
    document.querySelectorAll('[data-game-grid] .game-card').forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });

    const empty = document.querySelector('[data-empty]');
    if (empty) empty.hidden = visible !== 0;

    updateCount(visible);
  });
}

function fillHero(games) {
  const total = document.querySelector('[data-total-games]');
  const categories = document.querySelector('[data-total-categories]');
  if (total) total.textContent = pad2(games.length);
  if (categories) {
    categories.textContent = pad2(new Set(games.map((game) => game.category).filter(Boolean)).size);
  }
}

async function main() {
  const [gamesResult, articlesResult] = await Promise.allSettled([loadGames(), loadArticles()]);
  const games = gamesResult.status === 'fulfilled' && Array.isArray(gamesResult.value) ? gamesResult.value : [];
  const articles =
    articlesResult.status === 'fulfilled' && Array.isArray(articlesResult.value)
      ? articlesResult.value
      : [];

  renderTicker(articles, '街机厅已开放 · 随时开玩');

  const grid = document.querySelector('[data-game-grid]');
  const empty = document.querySelector('[data-empty]');

  if (!grid) return;

  if (!games.length) {
    grid.innerHTML = '';
    if (empty) {
      empty.hidden = false;
      empty.innerHTML =
        '<strong>暂时没有游戏</strong><p>请检查 data/games.json，或稍后刷新重试。</p>';
    }
    return;
  }

  fillHero(games);
  grid.innerHTML = games.map((game, index) => gameCard(game, index)).join('');
  setupFilters(games);
  initImageFallbacks(grid);
  initReveal(grid);
  initReveal();
}

main().catch((error) => {
  console.error('[signal-lab] games page failed', error);
});