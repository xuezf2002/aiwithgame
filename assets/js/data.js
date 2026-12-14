import { getLocale, localeMeta } from './i18n.js';

const PATHS = {
  site: 'data/site.json',
  articles: 'data/articles.json',
  games: 'data/games.json',
};

async function fetchJSON(path) {
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`${path} · HTTP ${response.status}`);
  }
  return response.json();
}

export const loadSite = () => fetchJSON(PATHS.site);

const asList = (data) => {
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.items)) return data.items;
  return [];
};

export const loadArticles = async () => asList(await fetchJSON(PATHS.articles));
export const loadGames = async () => asList(await fetchJSON(PATHS.games));

export function escapeHTML(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function safeUrl(value = '', { mailto = false } = {}) {
  const url = String(value).trim();
  if (!url) return '';
  if (/^(https?:)?\/\//i.test(url)) return url;
  if (mailto && /^mailto:/i.test(url)) return url;
  if (/^data:image\//i.test(url)) return url;
  if (/^[a-z0-9._~\-/]+(\?[^\s]*)?(#[^\s]*)?$/i.test(url) && !url.startsWith('//')) {
    return url;
  }
  return '';
}

export function pad2(value) {
  return String(value).padStart(2, '0');
}

export function formatDate(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  const code = getLocale();
  if (code === 'zh-Hans' || code === 'zh-Hant') {
    return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`;
  }

  try {
    return new Intl.DateTimeFormat(localeMeta().dateLocale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())}`;
  }
}

export function articleHref(id) {
  return `article.html?slug=${encodeURIComponent(id)}`;
}

export function gameHref(id) {
  return `game.html?slug=${encodeURIComponent(id)}`;
}

export function resolveEmbed(embed = '') {
  const value = String(embed).trim();
  if (/^https?:\/\//i.test(value)) return value;
  return value.replace(/^\/+/, '');
}

export function initImageFallbacks(root = document) {
  root.querySelectorAll('[data-fallback] img').forEach((img) => {
    const host = img.closest('[data-fallback]');
    if (!host) return;

    const markFailed = () => {
      host.classList.add('media--error');
      img.style.opacity = '0';
    };

    img.addEventListener('error', markFailed, { once: true });
    if (img.complete && img.naturalWidth === 0) markFailed();
  });
}

/* ---------------- markdown ---------------- */

let markdownLibs;

async function getMarkdownLibs() {
  if (!markdownLibs) {
    markdownLibs = (async () => {
      const [markedModule, purifyModule] = await Promise.all([
        import('https://cdn.jsdelivr.net/npm/marked@18/lib/marked.esm.js'),
        import('https://cdn.jsdelivr.net/npm/dompurify@3/dist/purify.es.mjs'),
      ]);
      const marked = markedModule.marked || markedModule.default;
      const purify = purifyModule.default || purifyModule;
      return { marked, purify };
    })();
  }
  return markdownLibs;
}

function fallbackMarkdown(markdown = '') {
  const inline = (text) =>
    escapeHTML(text)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
        const url = safeUrl(href);
        return url ? `<a href="${escapeHTML(url)}" rel="noopener">${label}</a>` : label;
      });

  return String(markdown)
    .split(/\n{2,}/)
    .map((block) => {
      const value = block.trim();
      if (!value) return '';
      if (/^###\s+/.test(value)) return `<h3>${inline(value.replace(/^###\s+/, ''))}</h3>`;
      if (/^##\s+/.test(value)) return `<h2>${inline(value.replace(/^##\s+/, ''))}</h2>`;
      if (/^#\s+/.test(value)) return `<h2>${inline(value.replace(/^#\s+/, ''))}</h2>`;
      if (/^>\s?/.test(value)) {
        const text = value
          .split('\n')
          .map((line) => line.replace(/^>\s?/, ''))
          .join('<br>');
        return `<blockquote><p>${inline(text)}</p></blockquote>`;
      }
      if (/^[-*]\s+/m.test(value)) {
        const items = value
          .split('\n')
          .map((line) => line.replace(/^[-*]\s+/, '').trim())
          .filter(Boolean)
          .map((line) => `<li>${inline(line)}</li>`)
          .join('');
        return `<ul>${items}</ul>`;
      }
      if (/^\d+\.\s+/m.test(value)) {
        const items = value
          .split('\n')
          .map((line) => line.replace(/^\d+\.\s+/, '').trim())
          .filter(Boolean)
          .map((line) => `<li>${inline(line)}</li>`)
          .join('');
        return `<ol>${items}</ol>`;
      }
      return `<p>${inline(value).replace(/\n/g, '<br>')}</p>`;
    })
    .join('\n');
}

export async function renderMarkdown(markdown = '') {
  try {
    const { marked, purify } = await getMarkdownLibs();
    const html = marked.parse(String(markdown), { gfm: true, breaks: false });
    return purify.sanitize(html, { ADD_ATTR: ['target'] });
  } catch (error) {
    console.warn('[signal-lab] markdown CDN unavailable, using fallback renderer.', error);
    return fallbackMarkdown(markdown);
  }
}