import {
  escapeHTML,
  formatDate,
  gameHref,
  initImageFallbacks,
  loadArticles,
  loadGames,
  resolveEmbed,
  safeUrl,
} from './data.js';
import { initChrome, renderTicker } from './ui.js';

initChrome();

const params = new URLSearchParams(window.location.search);
const slug = params.get('slug');

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function showError(message) {
  const wrap = document.querySelector('[data-play-wrap]');
  if (!wrap) return;
  wrap.innerHTML = `
    <a class="back-link" href="games.html">← 返回街机厅</a>
    <div class="state">
      <strong>没有找到这款游戏</strong>
      <p>${escapeHTML(message)}</p>
      <p><a href="games.html">看看其他游戏 →</a></p>
    </div>`;
}

function renderRelated(games, current) {
  const container = document.querySelector('[data-related]');
  const block = document.querySelector('[data-related-block]');
  if (!container) return;

  const related = [...games]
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
              ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(game.title)}" loading="lazy" />`
              : '<span class="rg-cover" aria-hidden="true"></span>'
          }
          <span>
            <span class="rg-title">${escapeHTML(game.title)}</span>
            <span class="rg-sub">${escapeHTML(game.subtitle || 'ARCADE')}</span>
          </span>
          <span class="rg-arrow" aria-hidden="true">→</span>
        </a>`;
    })
    .join('');

  if (block) block.hidden = false;
  initImageFallbacks(container);
}

async function main() {
  const [gamesResult, articlesResult] = await Promise.allSettled([loadGames(), loadArticles()]);
  const games = gamesResult.status === 'fulfilled' && Array.isArray(gamesResult.value) ? gamesResult.value : [];
  const articles =
    articlesResult.status === 'fulfilled' && Array.isArray(articlesResult.value)
      ? articlesResult.value
      : [];

  renderTicker(articles, '街机厅已开放 · 随时开玩');

  if (!slug) {
    showError('缺少游戏标识，请从街机厅列表进入。');
    return;
  }

  const game = games.find((item) => item.id === slug);
  if (!game) {
    showError('这款游戏可能已经下架，或者链接中的标识不正确。');
    return;
  }

  document.title = `${game.title} · 街机厅 | 信号实验室`;

  const description = document.querySelector('meta[name="description"]');
  if (description && game.description) description.setAttribute('content', game.description);

  setText('[data-game-category]', game.category || '街机');
  setText('[data-game-title]', game.title);
  setText('[data-game-subtitle]', game.subtitle || 'ARCADE');
  setText('[data-game-desc]', game.description || '');
  setText('[data-game-difficulty]', game.difficulty || '未标注');
  setText('[data-game-players]', game.players || '单人');
  setText('[data-game-controls]', game.controls || '按游戏内提示操作');
  setText('[data-game-date]', formatDate(new Date()));

  const tags = document.querySelector('[data-game-tags]');
  if (tags) {
    tags.innerHTML = (game.tags || [])
      .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
      .join('');
  }

  const embed = resolveEmbed(game.embed);
  const iframe = document.querySelector('[data-player]');
  const frame = document.querySelector('[data-player-frame]');
  const newWindow = document.querySelector('[data-new-window]');

  if (!embed) {
    if (frame) {
      frame.innerHTML =
        '<div class="state" style="height:100%;display:grid;place-items:center"><strong>未配置游戏地址</strong><p>请在后台为这款游戏填写 embed 字段。</p></div>';
    }
  } else if (iframe) {
    iframe.addEventListener('load', () => frame?.classList.add('is-loaded'));
    iframe.src = embed;
    if (newWindow) {
      newWindow.href = embed;
      newWindow.hidden = false;
    }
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
      fullscreen.textContent = document.fullscreenElement ? '退出全屏' : '全屏';
    });
  }

  if (reload && iframe && embed) {
    reload.addEventListener('click', () => {
      iframe.src = embed;
    });
  }

  renderRelated(games, game);
}

main().catch((error) => {
  console.error('[signal-lab] game page failed', error);
  showError('游戏数据加载失败，请稍后刷新重试。');
});