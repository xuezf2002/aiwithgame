import {
  articleHref,
  escapeHTML,
  formatDate,
  initImageFallbacks,
  loadArticles,
  loadSite,
  renderMarkdown,
  safeUrl,
} from './data.js';
import {
  FALLBACK_LOCALE,
  applyI18n,
  getLocale,
  hasLocale,
  initI18n,
  label,
  localeName,
  onLocaleChange,
  pick,
  t,
} from './i18n.js';
import { applySiteMeta, initChrome, initReveal, renderTicker } from './ui.js';

initI18n();
initChrome();

const slug = new URLSearchParams(window.location.search).get('slug');
const state = { articles: [], article: null, site: null };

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
        <strong>${escapeHTML(t('article.notFound'))}</strong>
        <p>${escapeHTML(message)}</p>
        <p><a href="index.html">${escapeHTML(t('cta.allIntel'))} →</a></p>
      </div>`;
  }
}

function relatedCard(article) {
  const cover = safeUrl(article.cover);
  const fallbackLabel = escapeHTML(label('cat', article.category) || 'SIGNAL');
  return `
    <article class="story">
      <a class="story-link" href="${articleHref(article.id)}">
        <div class="story-media ${cover ? '' : 'media--error'}" data-fallback="${fallbackLabel}">
          ${
            cover
              ? `<img src="${escapeHTML(cover)}" alt="${escapeHTML(pick(article.title))}" loading="lazy" />`
              : ''
          }
        </div>
        <div class="story-body">
          <div class="meta">
            <span class="cat">${escapeHTML(label('cat', article.category))}</span>
            <span class="dot"></span>
            <time datetime="${escapeHTML(article.date || '')}">${formatDate(article.date)}</time>
          </div>
          <h3 class="story-title">${escapeHTML(pick(article.title))}</h3>
          <span class="story-read">${t('story.more')} <span class="arrow">→</span></span>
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
    try {
      await navigator.clipboard.writeText(window.location.href);
      button.textContent = t('article.copied');
    } catch {
      button.textContent = t('article.copyFail');
    }
    setTimeout(() => {
      button.textContent = t('article.copy');
    }, 2200);
  });
}

async function renderArticle() {
  const article = state.article;
  if (!article) return;

  const title = pick(article.title);
  const excerpt = pick(article.excerpt);
  const author = article.author || t('article.defaultAuthor');

  document.title = `${title} — SIGNAL LAB`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta && excerpt) meta.setAttribute('content', excerpt);

  setText('[data-article-category]', label('cat', article.category));
  setText('[data-article-date]', formatDate(article.date));
  setText('[data-article-author]', author);
  setText('[data-article-read]', article.read_time || '');
  setText('[data-article-title]', title);
  setText('[data-article-excerpt]', excerpt || '');

  const dateNode = document.querySelector('[data-article-date]');
  if (dateNode && article.date) dateNode.setAttribute('datetime', article.date);

  const tags = document.querySelector('[data-article-tags]');
  if (tags) {
    const list = pick(article.tags);
    tags.innerHTML = (Array.isArray(list) ? list : [])
      .map((tag) => `<span class="tag">${escapeHTML(tag)}</span>`)
      .join('');
  }

  const coverBox = document.querySelector('[data-article-cover]');
  const coverInner = document.querySelector('[data-article-cover-inner]');
  const cover = safeUrl(article.cover);
  if (coverBox && coverInner) {
    if (cover) {
      coverInner.innerHTML = `<img src="${escapeHTML(cover)}" alt="${escapeHTML(
        title,
      )}" loading="eager" />
        <span class="story-index">COVER / ${escapeHTML(
          label('cat', article.category) || 'SIGNAL',
        )}</span>`;
    } else {
      coverBox.hidden = true;
    }
  }

  const notice = document.querySelector('[data-body-notice]');
  const prose = document.querySelector('[data-prose]');
  const localizedBody = getLocale() !== FALLBACK_LOCALE && !hasLocale(article.body, getLocale());
  if (notice) {
    notice.hidden = !localizedBody;
    notice.textContent = localizedBody
      ? t('article.bodyNotice', { lang: localeName() })
      : '';
  }

  if (prose) {
    prose.innerHTML = await renderMarkdown(pick(article.body) || '');
  }

  const authorName = document.querySelector('[data-author-name]');
  const avatar = document.querySelector('[data-author-avatar]');
  if (authorName) authorName.textContent = author;
  if (avatar) avatar.textContent = author.slice(0, 1);

  renderRelated(state.articles, article);
}

async function main() {
  let articles = [];
  const [articlesResult, siteResult] = await Promise.allSettled([loadArticles(), loadSite()]);
  try {
    articles = Array.isArray(articlesResult.value) ? articlesResult.value : [];
    state.site = siteResult.status === 'fulfilled' ? siteResult.value : null;
  } catch (error) {
    console.error('[signal-lab] article data failed', error);
  }

  applySiteMeta(state.site);
  renderTicker(articles, t('ticker.live'));

  if (!slug) {
    showError(t('article.missingSlug'));
    return;
  }

  const article = articles.find((item) => item.id === slug);
  if (!article) {
    showError(t('article.gone'));
    return;
  }

  state.articles = articles;
  state.article = article;

  await renderArticle();
  setupProgress();
  setupCopyLink();
  initImageFallbacks();
  initReveal();

  onLocaleChange(async () => {
    applyI18n();
    applySiteMeta(state.site);
    renderTicker(state.articles, t('ticker.live'));
    await renderArticle();
    const button = document.querySelector('[data-copy-link]');
    if (button) button.textContent = t('article.copy');
  });
}

main().catch((error) => {
  console.error('[signal-lab] article page failed', error);
  showError(t('article.loadFailed'));
});