import { url, SITE } from '../config.js';
import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr, getLang, setLang } from '../core/i18n.js';
import { routes, coursesUrl, freeUrl } from '../core/routes.js';
import { cart, favourites } from '../core/store.js';
import { CATEGORIES } from '../data/categories.js';
import { openDrawer } from './cart-drawer.js';

const page = () => document.body.dataset.page;
const current = (...names) => (names.includes(page()) ? ' aria-current="page"' : '');

function megaHtml() {
  return `
  <div class="mega" id="mega-courses" role="region" aria-label="${esc(t('categories'))}">
    <div class="container mega__inner">
      <div class="mega__grid">
        ${CATEGORIES.map(
          (c) => `
          <section class="mega__cat">
            <a class="mega__cat-head" href="${coursesUrl(c.id)}">
              <span class="mega__icon">${icon(c.icon, 22)}</span>
              <span><strong>${esc(tr(c.name))}</strong><small>${esc(tr(c.levels))}</small></span>
            </a>
            <p>${esc(tr(c.desc))}</p>
            <ul>${c.links
              .map((l) => `<li><a href="${url(l.path)}">${esc(tr(l.label))}${icon('chevron-right', 14)}</a></li>`)
              .join('')}</ul>
          </section>`
        ).join('')}
        <section class="mega__cta">
          <span class="mega__cta-icon">${icon('sparkles', 24)}</span>
          <h3>${esc(t('cd_free_title'))}</h3>
          <p>${esc(tr({ bn: 'কোর্স বেছে নেওয়ার আগে একটি ফ্রি ক্লাসে অংশ নিন।', en: 'Join a free class before you choose your course.' }))}</p>
          <a class="btn btn--accent btn--sm" href="${freeUrl()}">${esc(t('book_free_class'))}</a>
          <a class="mega__all" href="${routes.courses}">${esc(t('all_courses_link'))} ${icon('arrow-right', 16)}</a>
        </section>
      </div>
    </div>
  </div>`;
}

function mobileNavHtml() {
  return `
  <div class="mobile-nav" id="mobile-nav" aria-label="${esc(t('menu'))}">
    <div class="mobile-nav__inner">
      <ul>
        <li><a href="${routes.home}"${current('home')}>${icon('home', 18, 'nav-ico')}${esc(t('nav_home'))}</a></li>
        <li><a href="${routes.about}"${current('about')}>${icon('info', 18, 'nav-ico')}${esc(t('nav_about'))}</a></li>
        <li class="acc">
          <button type="button" class="acc__btn" aria-expanded="false" aria-controls="m-courses"><span class="nav-lbl">${icon('cap', 18, 'nav-ico')}${esc(t('nav_courses'))}</span>${icon('chevron-down', 18)}</button>
          <div class="acc__panel" id="m-courses"><div>
            ${CATEGORIES.map(
              (c) => `
              <div class="acc acc--sub">
                <button type="button" class="acc__btn acc__btn--sub" aria-expanded="false" aria-controls="m-cat-${c.id}">
                  <span class="mega__icon mega__icon--sm">${icon(c.icon, 16)}</span>${esc(tr(c.name))}${icon('chevron-down', 16)}</button>
                <div class="acc__panel" id="m-cat-${c.id}"><div><ul>
                  <li class="muted">${esc(tr(c.levels))}</li>
                  ${c.links.map((l) => `<li><a href="${url(l.path)}">${esc(tr(l.label))}</a></li>`).join('')}
                  <li><a class="more" href="${coursesUrl(c.id)}">${esc(t('all_courses_link'))}</a></li>
                </ul></div></div>
              </div>`
            ).join('')}
            <a class="mobile-nav__all" href="${routes.courses}">${esc(t('all_courses_link'))} ${icon('arrow-right', 16)}</a>
          </div></div>
        </li>
        <li><a href="${routes.free}"${current('free-class')}>${icon('sparkles', 18, 'nav-ico')}${esc(t('nav_free'))}</a></li>
        <li><a href="${routes.founder}"${current('founder')}>${icon('users', 18, 'nav-ico')}${esc(t('nav_trainers'))}</a></li>
        <li><a href="${routes.contact}"${current('contact')}>${icon('phone', 18, 'nav-ico')}${esc(t('nav_contact'))}</a></li>
      </ul>
      <div class="mobile-nav__social">
        <strong>${esc(t('community'))}</strong>
        <a href="${SITE.facebookGroup}" target="_blank" rel="noopener noreferrer">${icon('users', 18, 'nav-ico')}${esc(t('join_forum'))}</a>
        <a href="${SITE.facebookPage}" target="_blank" rel="noopener noreferrer">${icon('facebook', 18, 'nav-ico')}${esc(t('follow_page'))}</a>
      </div>
      <a class="btn btn--primary btn--block" href="${routes.courses}">${esc(t('enroll_now'))}</a>
    </div>
  </div>`;
}

export function renderHeader() {
  const host = document.getElementById('site-header');
  if (!host) return;
  const lang = getLang();
  host.innerHTML = `
  <header class="site-header" id="site-header-bar">
    <div class="container header__row">
      <a class="brand" href="${routes.home}" aria-label="SkillDev Academy — ${esc(t('nav_home'))}">
        <img src="${url('assets/logo/skilldev-logo-horizontal.png')}" alt="SkillDev Academy" width="136" height="43" decoding="async" fetchpriority="high">
      </a>

      <nav class="primary-nav" aria-label="${esc(t('main_nav'))}">
        <ul>
          <li><a href="${routes.home}"${current('home')}>${icon('home', 18, 'nav-ico')}${esc(t('nav_home'))}</a></li>
          <li><a href="${routes.about}"${current('about')}>${icon('info', 18, 'nav-ico')}${esc(t('nav_about'))}</a></li>
          <li class="has-mega">
            <button type="button" class="nav-btn" aria-expanded="false" aria-controls="mega-courses" aria-haspopup="true"${current('courses', 'course')}>
              ${icon('cap', 18, 'nav-ico')}${esc(t('nav_courses'))}${icon('chevron-down', 16)}</button>
          </li>
          <li><a href="${routes.free}"${current('free-class')}>${icon('sparkles', 18, 'nav-ico')}${esc(t('nav_free'))}</a></li>
          <li><a href="${routes.founder}"${current('founder')}>${icon('users', 18, 'nav-ico')}${esc(t('nav_trainers'))}</a></li>
          <li><a href="${routes.contact}"${current('contact')}>${icon('phone', 18, 'nav-ico')}${esc(t('nav_contact'))}</a></li>
        </ul>
      </nav>

      <div class="header__actions">
        <div class="lang-toggle" role="group" aria-label="${esc(t('lang_switch'))}">
          <button type="button" data-lang="bn" aria-pressed="${lang === 'bn'}" lang="bn">বাংলা</button>
          <button type="button" data-lang="en" aria-pressed="${lang === 'en'}" lang="en">English</button>
        </div>
        <a class="icon-btn" href="${routes.favourites}" aria-label="${esc(t('favourites'))}" title="${esc(t('favourites'))}">
          ${icon('heart', 22)}<span class="count" data-fav-count hidden>0</span></a>
        <button type="button" class="icon-btn" data-open-cart aria-label="${esc(t('cart'))}" title="${esc(t('cart'))}">
          ${icon('cart', 22)}<span class="count" data-cart-count hidden>0</span></button>
        <a class="btn btn--primary btn--sm header__enroll" href="${routes.courses}">${esc(t('enroll_now'))}</a>
        <button type="button" class="icon-btn menu-btn" aria-expanded="false" aria-controls="mobile-nav" aria-label="${esc(t('menu'))}">
          <span class="menu-btn__open">${icon('menu', 24)}</span><span class="menu-btn__close">${icon('x', 24)}</span></button>
      </div>
    </div>
    ${megaHtml()}
    ${mobileNavHtml()}
  </header>`;
  syncCounts();
  bind(host);
}

/* ------------------------------ counts ------------------------------ */
export function syncCounts() {
  const set = (sel, n) =>
    document.querySelectorAll(sel).forEach((el) => {
      el.textContent = n > 99 ? '99+' : String(n);
      el.hidden = n === 0;
    });
  set('[data-cart-count]', cart.count());
  set('[data-fav-count]', favourites.count());
}

/* ------------------------------ behaviour ------------------------------ */
let globalBound = false;
const desktopHover = () => window.matchMedia('(min-width: 1024px) and (hover: hover)').matches;

function bind(host) {
  const bar = host.querySelector('.site-header');
  const megaBtn = host.querySelector('.nav-btn');
  const mega = host.querySelector('.mega');
  const li = host.querySelector('.has-mega');
  const menuBtn = host.querySelector('.menu-btn');
  const mobile = host.querySelector('.mobile-nav');
  let hoverTimer;

  const openMega = () => {
    clearTimeout(hoverTimer);
    bar.classList.add('mega-open');
    megaBtn.setAttribute('aria-expanded', 'true');
  };
  const closeMega = () => {
    clearTimeout(hoverTimer);
    bar.classList.remove('mega-open');
    megaBtn.setAttribute('aria-expanded', 'false');
  };
  const isOpen = () => bar.classList.contains('mega-open');

  megaBtn.addEventListener('click', () => (isOpen() ? closeMega() : openMega()));
  [li, mega].forEach((el) => {
    el.addEventListener('mouseenter', () => {
      if (!desktopHover()) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(openMega, 90);
    });
    el.addEventListener('mouseleave', () => {
      if (!desktopHover()) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(closeMega, 160);
    });
  });
  mega.addEventListener('focusout', (e) => {
    if (!mega.contains(e.relatedTarget) && e.relatedTarget !== megaBtn) closeMega();
  });

  // mobile menu
  const setMobile = (open) => {
    bar.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('no-scroll-m', open);
  };
  menuBtn.addEventListener('click', () => setMobile(!bar.classList.contains('menu-open')));
  mobile.addEventListener('click', (e) => {
    const b = e.target.closest('.acc__btn');
    if (b) {
      const open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
      b.parentElement.classList.toggle('is-open', !open);
      return;
    }
    if (e.target.closest('a')) setMobile(false);
  });

  // language
  host.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  // cart drawer
  host.querySelector('[data-open-cart]').addEventListener('click', openDrawer);

  // close on link click inside mega
  mega.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMega();
  });

  if (!globalBound) {
    globalBound = true;
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const b = document.querySelector('.site-header');
      if (b?.classList.contains('mega-open')) {
        b.classList.remove('mega-open');
        document.querySelector('.nav-btn')?.setAttribute('aria-expanded', 'false');
        document.querySelector('.nav-btn')?.focus();
      }
      if (b?.classList.contains('menu-open')) document.querySelector('.menu-btn')?.click();
    });
    document.addEventListener('click', (e) => {
      const b = document.querySelector('.site-header');
      if (!b) return;
      if (b.classList.contains('mega-open') && !e.target.closest('.mega') && !e.target.closest('.has-mega')) {
        b.classList.remove('mega-open');
        document.querySelector('.nav-btn')?.setAttribute('aria-expanded', 'false');
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        document.querySelector('.site-header')?.classList.remove('menu-open');
        document.documentElement.classList.remove('no-scroll-m');
      }
    });
    window.addEventListener('scroll', () => {
      document.querySelector('.site-header')?.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
  }
  bar.classList.toggle('is-scrolled', window.scrollY > 8);
}
