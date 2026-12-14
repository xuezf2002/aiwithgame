import {
  escapeHTML,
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
import { applySiteMeta, initChrome, initReveal, renderTicker } from './ui.js';

initI18n();
initChrome();

const state = { games: [], articles: [], site: null };

function gameCard(game, index) {
  const cover = safeUrl(game.cover);
  const fallbackLabel = escapeHTML(label('gcat', game.category) || 'GAME');
  const tags = (pick(game.tags) || [])
    .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
    .join('');

  return `
    <a class="game-card" href="game.html?slug=${encodeURIComponent(game.id)}"
       data-category="${escapeHTML(game.category || '')}" data-reveal>
      <div class="game-media ${cover ? '' : 'media--error'}" data-fallback="${fallbackLabel}">
        ${
          cover
            ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(
                pick(game.title),
              )}" loading="lazy" decoding="async" />`
            : ''
        }
        <span class="game-index">P${pad2(index + 1)}</span>
        ${
          game.difficulty
            ? `<span class="game-badge">${escapeHTML(label('diff', game.difficulty))}</span>`
            : ''
        }
      </div>
      <div class="game-body">
        <h2 class="game-title">${escapeHTML(pick(game.title))}</h2>
        <div class="game-sub">${escapeHTML(game.subtitle || 'ARCADE')}</div>
        <p class="game-desc">${escapeHTML(pick(game.description) || '')}</p>
        <div class="game-tags">${tags}</div>
        <div class="game-foot">
          <span>${escapeHTML(label('gcat', game.category))} · ${escapeHTML(
            label('players', game.players),
          )}</span>
          <span class="play">${t('cta.play')} <span aria-hidden="true">→</span></span>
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
    `<button class="chip is-active" type="button" data-filter="all">${escapeHTML(t('filter.all'))}</button>`,
    ...categories.map(
      (category) =>
        `<button class="chip" type="button" data-filter="${escapeHTML(category)}">${escapeHTML(
          label('gcat', category),
        )}</button>`,
    ),
  ].join('');

  const updateCount = (visible) => {
    if (!count) return;
    const total = document.querySelectorAll('[data-game-grid] .game-card').length;
    count.innerHTML = `<b>${pad2(visible)}</b> / ${pad2(total)} GAMES`;
  };

  updateCount(games.length);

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

function renderGames() {
  const grid = document.querySelector('[data-game-grid]');
  const empty = document.querySelector('[data-empty]');
  if (!grid) return;

  if (!state.games.length) {
    grid.innerHTML = '';
    if (empty) {
      empty.hidden = false;
      empty.innerHTML = `<strong>${escapeHTML(
        t('arcade.emptyTitle'),
      )}</strong><p>${escapeHTML(t('arcade.emptyText'))}</p>`;
    }
    return;
  }

  fillHero(state.games);
  grid.innerHTML = state.games.map((game, index) => gameCard(game, index)).join('');
  setupFilters(state.games);
  initImageFallbacks(grid);
  initReveal(grid);
}

async function main() {
  const [gamesResult, articlesResult, siteResult] = await Promise.allSettled([
    loadGames(),
    loadArticles(),
    loadSite(),
  ]);
  state.games =
    gamesResult.status === 'fulfilled' && Array.isArray(gamesResult.value) ? gamesResult.value : [];
  state.articles =
    articlesResult.status === 'fulfilled' && Array.isArray(articlesResult.value)
      ? articlesResult.value
      : [];
  state.site = siteResult.status === 'fulfilled' ? siteResult.value : null;

  applySiteMeta(state.site);
  renderTicker(state.articles, t('ticker.arcade'));
  renderGames();
  initReveal();

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', t('meta.arcadeDesc'));
  document.title = t('meta.arcadeTitle');

  onLocaleChange(() => {
    applyI18n();
    applySiteMeta(state.site);
    renderTicker(state.articles, t('ticker.arcade'));
    renderGames();
    if (meta) meta.setAttribute('content', t('meta.arcadeDesc'));
    document.title = t('meta.arcadeTitle');
  });
}

main().catch((error) => {
  console.error('[signal-lab] games page failed', error);
});