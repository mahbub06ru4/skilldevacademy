/**
 * App bootstrap. Every HTML page is a thin shell (<body data-page="…" data-root="…">);
 * this file renders the shared header/footer and the page module for that route.
 * Page modules export: render() → HTML string, mount(root)?, meta()?, structuredData()?, rerenderOn?[]
 */
import { SITE } from './config.js';
import { $, qs, reducedMotion } from './core/dom.js';
import { icon } from './core/icons.js';
import { t, tr, getLang, applyStatic } from './core/i18n.js';
import { renderHeader, syncCounts } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { initDrawer } from './components/cart-drawer.js';
import { initAccordions } from './components/faq.js';
import { initActions, syncButtons } from './actions.js';
import { waLink } from './core/whatsapp.js';

const LOADERS = {
  home: () => import('./pages/home.js'),
  about: () => import('./pages/about.js'),
  founder: () => import('./pages/founder.js'),
  courses: () => import('./pages/courses.js'),
  course: () => import('./pages/course.js'),
  'free-class': () => import('./pages/free-class.js'),
  'abacus-simulator': () => import('./pages/abacus-simulator.js'),
  cart: () => import('./pages/cart.js'),
  favourites: () => import('./pages/favourites.js'),
  checkout: () => import('./pages/checkout.js'),
  contact: () => import('./pages/contact.js'),
  careers: () => import('./pages/careers.js'),
  privacy: () => import('./pages/legal.js'),
  terms: () => import('./pages/legal.js'),
  refund: () => import('./pages/legal.js'),
  404: () => import('./pages/notfound.js'),
};

const page = document.body.dataset.page;
let mod = null;
let observer = null;

/* ------------------------- scroll reveal ------------------------- */
function observeReveals(root) {
  const items = [...root.querySelectorAll('.reveal:not(.is-visible)')];
  if (!items.length) return;
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  observer ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      }),
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  items.forEach((el) => observer.observe(el));
}

/* ------------------------- SEO / meta ------------------------- */
function setMeta(m) {
  if (!m) return;
  const title = tr(m.title);
  const full = page === 'home' ? title : `${title} | ${SITE.name}`;
  const desc = tr(m.description);
  document.title = full;
  const set = (sel, attr, val) => {
    const el = $(sel);
    if (el && val) el.setAttribute(attr, val);
  };
  set('meta[name="description"]', 'content', desc);
  set('meta[property="og:title"]', 'content', full);
  set('meta[property="og:description"]', 'content', desc);
  set('meta[name="twitter:title"]', 'content', full);
  set('meta[name="twitter:description"]', 'content', desc);
  set('meta[property="og:locale"]', 'content', getLang() === 'bn' ? 'bn_BD' : 'en_US');

  const file = location.pathname.split('/').pop() || 'index.html';
  let canonical = `${SITE.domain}/`;
  if (page !== 'home' && page !== '404') {
    canonical = `${SITE.domain}/pages/${file}${page === 'course' && qs('id') ? `?id=${encodeURIComponent(qs('id'))}` : ''}`;
  }
  set('link[rel="canonical"]', 'href', canonical);
  set('meta[property="og:url"]', 'content', canonical);
}

function setStructuredData(list = []) {
  document.querySelectorAll('script[data-ld]').forEach((s) => s.remove());
  list.forEach((obj) => {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.dataset.ld = '1';
    s.textContent = JSON.stringify(obj);
    document.head.appendChild(s);
  });
}

/* ------------------------- keep typed form values across re-renders ------------------------- */
const capture = (root) =>
  [...root.querySelectorAll('input[name],select[name],textarea[name]')].map((el) => [el.name, el.value, el === document.activeElement]);

function restore(root, saved) {
  let touched = null;
  saved.forEach(([name, value, focused]) => {
    const el = root.querySelector(`[name="${name}"]`);
    if (!el || value === '') return;
    if (el.tagName === 'SELECT' && ![...el.options].some((o) => o.value === value)) return;
    el.value = value;
    touched = el.form;
    if (focused) el.focus();
  });
  touched?.dispatchEvent(new Event('input', { bubbles: true }));
}

/* ------------------------- render ------------------------- */
function renderPage({ instant = false } = {}) {
  const app = $('#app');
  if (!app || !mod) return;
  const saved = capture(app);
  app.innerHTML = mod.render();
  mod.mount?.(app);
  restore(app, saved);
  setMeta(mod.meta?.());
  setStructuredData(mod.structuredData?.());
  syncButtons();
  if (instant) app.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  else observeReveals(app);
}

/* ------------------------- extras ------------------------- */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'to-top';
  btn.hidden = true;
  btn.innerHTML = icon('arrow-up', 22);
  const label = () => btn.setAttribute('aria-label', t('back_top'));
  label();
  window.addEventListener('langchange', label);
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }));
  document.body.appendChild(btn);
  window.addEventListener(
    'scroll',
    () => {
      btn.hidden = window.scrollY < 600;
    },
    { passive: true }
  );
}

/** Short fade-out before following an internal link (skipped for reduced motion / modified clicks). */
function initPageTransitions() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
    if (reducedMotion()) return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(() => (location.href = u.href), 140);
  });
  window.addEventListener('pageshow', () => document.body.classList.remove('is-leaving'));
}

function announceBar() {
  const host = document.getElementById('announce');
  if (!host) return;
  const draw = () => {
    host.innerHTML = `<div class="container announce__row"><span>${icon('sparkles', 16)} ${t('announce')}</span>
      <a href="${document.body.dataset.root ?? ''}pages/free-class.html">${t('announce_cta')} ${icon('arrow-right', 14)}</a>
      <span class="announce__hotline">${icon('phone', 16)} ${t('hotline')}:
        <a href="tel:+${SITE.whatsappNumber}" dir="ltr">${SITE.whatsappDisplay}</a>
        <a class="announce__wa" href="${waLink()}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 16)} (${t('whatsapp_available')})</a></span>
      <span class="announce__social">
        <a href="${SITE.facebookGroup}" target="_blank" rel="noopener noreferrer">${icon('users', 16)}<span class="lbl-long">${t('join_forum')}</span><span class="lbl-short">${t('join_forum_short')}</span></a>
        <a href="${SITE.facebookPage}" target="_blank" rel="noopener noreferrer">${icon('facebook', 16)}${t('follow_page')}</a></span></div>`;
  };
  draw();
  window.addEventListener('langchange', draw);
}

/* ------------------------- boot ------------------------- */
async function boot() {
  applyStatic();
  announceBar();
  renderHeader();
  renderFooter();
  initDrawer();
  initActions();
  initAccordions();
  initBackToTop();
  initPageTransitions();

  try {
    mod = await (LOADERS[page] ?? LOADERS[404])();
    renderPage();
  } catch (err) {
    console.error(err);
    $('#app').innerHTML = `<div class="container section"><p>Something went wrong while loading this page. Please refresh.</p></div>`;
  }

  // language switch re-renders everything in place (route + query string are untouched)
  window.addEventListener('langchange', () => {
    applyStatic();
    renderHeader();
    renderFooter();
    renderPage({ instant: true });
  });
  (mod?.rerenderOn ?? []).forEach((evt) => window.addEventListener(evt, () => renderPage({ instant: true })));
  window.addEventListener('pageshow', syncCounts);

  document.body.classList.add('is-ready');
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

boot();
