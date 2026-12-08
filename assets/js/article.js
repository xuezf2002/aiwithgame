import {
  articleHref,
  escapeHTML,
  formatDate,
  initImageFallbacks,
  loadArticles,
  renderMarkdown,
  safeUrl,
} from './data.js';
import { initChrome, initReveal, renderTicker } from './ui.js';

initChrome();

const slug = new URLSearchParams(window.location.search).get('slug');

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    if (value !== undefined && value !== null && value !== '') node.textContent = value;
  });
}

function showError(message) {
  const content = document.querySelector('[data-article-content]');
  const error = document.querySelector('[data-article-error]');
  if (content) content.hidden = true;
  if (error) {
    error.hidden = false;
    error.innerHTML = `
      <div class="state">
        <strong>没有找到这篇情报</strong>
        <p>${escapeHTML(message)}</p>
        <p><a href="index.html">返回首页 →</a></p>
      </div>`;
  }
}

function relatedCard(article) {
  const cover = safeUrl(article.cover);
  const label = escapeHTML(article.category || '情报');
  return `
    <article class="story">
      <a class="story-link" href="${articleHref(article.id)}">
        <div class="story-media ${cover ? '' : 'media--error'}" data-fallback="${label}">
          ${
            cover
              ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(article.title)}" loading="lazy" />`
              : ''
          }
        </div>
        <div class="story-body">
          <div class="meta">
            <span class="cat">${escapeHTML(article.category || '情报')}</span>
            <span class="dot"></span>
            <time datetime="${escapeHTML(article.date || '')}">${formatDate(article.date)}</time>
          </div>
          <h3 class="story-title">${escapeHTML(article.title)}</h3>
          <span class="story-read">继续阅读 <span class="arrow">→</span></span>
        </div>
      </a>
    </article>`;
}

function renderRelated(articles, current) {
  const grid = document.querySelector('[data-related-grid]');
  if (!grid) return;

  const related = [...articles]
    .filter((article) => article.id !== current.id)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category))
    .slice(0, 2);

  if (!related.length) {
    const block = document.querySelector('[data-related-block]');
    if (block) block.hidden = true;
    return;
  }

  grid.innerHTML = related.map(relatedCard).join('');
  initImageFallbacks(grid);
}

function setupProgress() {
  const bar = document.querySelector('[data-progress]');
  if (!bar) return;

  const update = () => {
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    const ratio = max > 0 ? Math.min(root.scrollTop / max, 1) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

function setupCopyLink() {
  const button = document.querySelector('[data-copy-link]');
  if (!button) return;

  button.addEventListener('click', async () => {
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(window.location.href);
      button.textContent = '链接已复制 ✓';
    } catch {
      button.textContent = '复制失败，请手动复制地址';
    }
    setTimeout(() => {
      button.textContent = original;
    }, 2200);
  });
}

async function main() {
  let articles = [];
  try {
    const data = await loadArticles();
    articles = Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('[signal-lab] article data failed', error);
  }

  renderTicker(articles);

  if (!slug) {
    showError('缺少文章标识，请从首页进入。');
    return;
  }

  const article = articles.find((item) => item.id === slug);
  if (!article) {
    showError('这篇文章可能已经下线，或者链接中的标识不正确。');
    return;
  }

  document.title = `${article.title} | 信号实验室`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta && article.excerpt) meta.setAttribute('content', article.excerpt);

  setText('[data-article-category]', article.category || '情报');
  setText('[data-article-date]', formatDate(article.date));
  setText('[data-article-author]', article.author || '信号实验室');
  setText('[data-article-read]', article.read_time || '');
  setText('[data-article-title]', article.title);
  setText('[data-article-excerpt]', article.excerpt || '');

  const dateNode = document.querySelector('[data-article-date]');
  if (dateNode && article.date) dateNode.setAttribute('datetime', article.date);

  const tags = document.querySelector('[data-article-tags]');
  if (tags) {
    tags.innerHTML = (article.tags || [])
      .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
      .join('');
  }

  const coverBox = document.querySelector('[data-article-cover]');
  const coverInner = document.querySelector('[data-article-cover-inner]');
  const cover = safeUrl(article.cover);
  if (coverBox && coverInner) {
    if (cover) {
      coverInner.innerHTML = `<img src="${escapeHTML(cover)}" alt="${escapeHTML(
        article.title,
      )}" loading="eager" />
        <span class="story-index">COVER / ${escapeHTML(article.category || 'SIGNAL')}</span>`;
    } else {
      coverBox.hidden = true;
    }
  }

  const prose = document.querySelector('[data-prose]');
  if (prose) {
    prose.innerHTML = await renderMarkdown(article.body || '');
  }

  const authorName = document.querySelector('[data-author-name]');
  const avatar = document.querySelector('[data-author-avatar]');
  if (authorName) authorName.textContent = article.author || '信号实验室';
  if (avatar) avatar.textContent = (article.author || '信').slice(0, 1);

  renderRelated(articles, article);
  setupProgress();
  setupCopyLink();
  initImageFallbacks();
  initReveal();
}

main().catch((error) => {
  console.error('[signal-lab] article page failed', error);
  showError('文章加载失败，请稍后刷新重试。');
});