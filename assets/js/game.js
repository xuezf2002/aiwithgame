import {
  escapeHTML,
  gameHref,
  initImageFallbacks,
  loadArticles,
  loadGames,
  loadSite,
  resolveEmbed,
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
import { applySiteMeta, initChrome, renderTicker } from './ui.js';

initI18n();
initChrome();

const params = new URLSearchParams(window.location.search);
const slug = params.get('slug');
const state = { games: [], articles: [], game: null, site: null };

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function showError(message) {
  const wrap = document.querySelector('[data-play-wrap]');
  if (!wrap) return;
  wrap.innerHTML = `
    <a class="back-link" href="games.html">${escapeHTML(t('game.back'))}</a>
    <div class="state">
      <strong>${escapeHTML(t('game.notFound'))}</strong>
      <p>${escapeHTML(message)}</p>
      <p><a href="games.html">${escapeHTML(t('game.relatedAll'))} →</a></p>
    </div>`;
}

function renderRelated() {
  const container = document.querySelector('[data-related]');
  const block = document.querySelector('[data-related-block]');
  const current = state.game;
  if (!container || !current) return;

  const related = [...state.games]
    .filter((game) => game.id !== current.id)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category))
    .slice(0, 2);

  if (!related.length) {
    if (block) block.hidden = true;
    return;
  }

  container.innerHTML = related
    .map((game) => {
      const cover = safeUrl(game.cover);
      return `
        <a class="related-game" href="${gameHref(game.id)}">
          ${
            cover
              ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(pick(game.title))}" loading="lazy" />`
              : '<span class="rg-cover" aria-hidden="true"></span>'
          }
          <span>
            <span class="rg-title">${escapeHTML(pick(game.title))}</span>
            <span class="rg-sub">${escapeHTML(game.subtitle || 'ARCADE')}</span>
          </span>
          <span class="rg-arrow" aria-hidden="true">→</span>
        </a>`;
    })
    .join('');

  if (block) block.hidden = false;
  initImageFallbacks(container);
}

function renderGame() {
  const game = state.game;
  if (!game) return;

  document.title = `${pick(game.title)} — SIGNAL LAB ARCADE`;

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', pick(game.description) || '');

  document.querySelectorAll('[data-game-category]').forEach((node) => {
    node.textContent = label('gcat', game.category);
  });
  setText('[data-game-title]', pick(game.title));
  setText('[data-game-subtitle]', game.subtitle || 'ARCADE');
  setText('[data-game-desc]', pick(game.description) || '');
  setText('[data-game-difficulty]', game.difficulty ? label('diff', game.difficulty) : t('game.unrated'));
  setText('[data-game-players]', game.players ? label('players', game.players) : '—');
  setText('[data-game-controls]', pick(game.controls) || t('game.defaultControls'));

  const tags = document.querySelector('[data-game-tags]');
  if (tags) {
    const list = pick(game.tags);
    tags.innerHTML = (Array.isArray(list) ? list : [])
      .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
      .join('');
  }

  renderRelated();
}

function setupPlayer(game) {
  const embed = resolveEmbed(game.embed);
  const iframe = document.querySelector('[data-player]');
  const frame = document.querySelector('[data-player-frame]');
  const newWindow = document.querySelector('[data-new-window]');

  if (!embed) {
    if (frame) {
      frame.innerHTML = `<div class="state" style="height:100%;display:grid;place-items:center"><strong>${escapeHTML(
        t('game.noEmbedTitle'),
      )}</strong><p>${escapeHTML(t('game.noEmbedText'))}</p></div>`;
    }
    return;
  }

  if (iframe) {
    iframe.addEventListener('load', () => frame?.classList.add('is-loaded'));
    iframe.src = embed;
    iframe.title = `${pick(game.title)} · SIGNAL LAB`;
  }
  if (newWindow) {
    newWindow.href = embed;
    newWindow.hidden = false;
  }

  const fullscreen = document.querySelector('[data-fullscreen]');
  const shell = document.querySelector('[data-player-shell]');
  const reload = document.querySelector('[data-reload]');

  if (fullscreen && shell) {
    fullscreen.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else {
          await shell.requestFullscreen();
        }
      } catch (error) {
        console.warn('[signal-lab] fullscreen unavailable', error);
      }
    });

    document.addEventListener('fullscreenchange', () => {
      fullscreen.textContent = document.fullscreenElement ? t('game.exit') : t('game.fullscreen');
    });
  }

  if (reload && iframe) {
    reload.addEventListener('click', () => {
      iframe.src = embed;
    });
  }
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

  if (!slug) {
    showError(t('game.missingSlug'));
    return;
  }

  const game = state.games.find((item) => item.id === slug);
  if (!game) {
    showError(t('game.gone'));
    return;
  }

  state.game = game;
  renderGame();
  setupPlayer(game);

  onLocaleChange(() => {
    applyI18n();
    applySiteMeta(state.site);
    renderTicker(state.articles, t('ticker.arcade'));
    renderGame();
    const fullscreen = document.querySelector('[data-fullscreen]');
    if (fullscreen) {
      fullscreen.textContent = document.fullscreenElement ? t('game.exit') : t('game.fullscreen');
    }
  });
}

main().catch((error) => {
  console.error('[signal-lab] game page failed', error);
  showError(t('game.loadFailed'));
});