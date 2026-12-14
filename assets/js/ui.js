import { articleHref, escapeHTML, pad2 } from './data.js';
import { pick } from './i18n.js';

export function initChrome() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');

  if (toggle && nav) {
    const close = () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    };

    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });
  }

  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const tick = () => {
      const now = new Date();
      clock.textContent = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
}

export function renderTicker(articles = [], fallback = '') {
  const track = document.querySelector('[data-ticker]');
  if (!track) return;

  const list = articles.slice(0, 6);
  let html = '';

  if (list.length) {
    html = list
      .map(
        (article, index) =>
          `<a class="ticker-item" href="${articleHref(article.id)}"><span class="no">${pad2(
            index + 1,
          )}</span>${escapeHTML(pick(article.title))}<span class="ticker-sep">/</span></a>`,
      )
      .join('');
  } else {
    html = `<span class="ticker-item">${escapeHTML(fallback)}<span class="ticker-sep">/</span></span>`;
  }

  track.innerHTML = html + html;
}

export function initReveal(root = document) {
  const targets = root.querySelectorAll('[data-reveal]:not(.is-visible)');

  if (!('IntersectionObserver' in window)) {
    targets.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
  );

  targets.forEach((node, index) => {
    if (!node.style.getPropertyValue('--delay')) {
      node.style.setProperty('--delay', `${Math.min(index * 60, 360)}ms`);
    }
    observer.observe(node);
  });
}

export function setText(selector, value) {
  if (value === undefined || value === null || value === '') return;
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

export function setHTML(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.innerHTML = value;
}

/** 用 site.json 里的多语言文案填充品牌名、页脚说明等通用文案 */
export function applySiteMeta(site) {
  if (!site) return;
  [
    ['site_name', pick(site.site_name)],
    ['footer_note', pick(site.footer_note)],
  ].forEach(([key, value]) => {
    if (!value) return;
    document.querySelectorAll(`[data-site="${key}"]`).forEach((node) => {
      node.textContent = value;
    });
  });
}