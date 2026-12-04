import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, money } from '../core/i18n.js';
import { routes } from '../core/routes.js';
import { cart } from '../core/store.js';
import { cartLineHtml, cartNotes } from './cart-lines.js';

let el, overlay, lastFocus;

function build() {
  overlay = document.createElement('div');
  overlay.className = 'drawer-overlay';
  overlay.addEventListener('click', closeDrawer);
  el = document.createElement('aside');
  el.className = 'drawer';
  el.id = 'cart-drawer';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', t('cart_title'));
  el.setAttribute('aria-hidden', 'true');
  el.inert = true;
  document.body.append(overlay, el);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) closeDrawer();
    if (e.key === 'Tab' && isOpen()) trapFocus(e);
  });
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-drawer]') || e.target.closest('a')) closeDrawer();
  });
}

const isOpen = () => el?.classList.contains('is-open');

function trapFocus(e) {
  const f = [...el.querySelectorAll('a[href],button:not([disabled]),select,input')].filter((n) => n.offsetParent !== null);
  if (!f.length) return;
  const first = f[0];
  const last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

export function renderDrawer() {
  if (!el) return;
  el.setAttribute('aria-label', t('cart_title'));
  const lines = cart.lines();
  const totals = cart.totals();
  el.innerHTML = `
    <div class="drawer__head">
      <h2>${icon('cart', 20)} ${esc(t('cart_title'))} <span class="drawer__count">${lines.length}</span></h2>
      <button type="button" class="icon-btn" data-close-drawer aria-label="${esc(t('close'))}">${icon('x', 22)}</button>
    </div>
    ${
      lines.length
        ? `<ul class="drawer__body cart-lines">${lines.map((l) => cartLineHtml(l, { compact: true })).join('')}</ul>
           <div class="drawer__foot">
             <div class="totals"><span>${esc(t('total'))}</span><strong>${esc(money(totals.total))}</strong></div>
             ${cartNotes(totals)}
             <a class="btn btn--primary btn--block" href="${routes.checkout}">${esc(t('checkout'))}</a>
             <a class="btn btn--outline btn--block" href="${routes.cart}">${esc(t('view_cart'))}</a>
           </div>`
        : `<div class="drawer__body drawer__empty">
             <span class="empty-icon">${icon('cart', 40)}</span>
             <p><strong>${esc(t('cart_empty'))}</strong></p><p>${esc(t('cart_empty_hint'))}</p>
             <a class="btn btn--primary" href="${routes.courses}">${esc(t('explore_courses'))}</a>
           </div>`
    }`;
}

export function openDrawer() {
  if (!el) build();
  renderDrawer();
  lastFocus = document.activeElement;
  el.inert = false;
  el.setAttribute('aria-hidden', 'false');
  overlay.classList.add('is-open');
  el.classList.add('is-open');
  document.documentElement.classList.add('no-scroll');
  el.querySelector('[data-close-drawer]')?.focus();
}

export function closeDrawer() {
  if (!el) return;
  el.classList.remove('is-open');
  overlay.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  el.inert = true;
  document.documentElement.classList.remove('no-scroll');
  lastFocus?.focus?.();
}

/** Keep drawer content fresh. */
export function initDrawer() {
  build();
  window.addEventListener('cartchange', renderDrawer);
  window.addEventListener('langchange', renderDrawer);
}
