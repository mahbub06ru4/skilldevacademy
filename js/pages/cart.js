import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, money } from '../core/i18n.js';
import { routes } from '../core/routes.js';
import { cart } from '../core/store.js';
import { cartLineHtml, cartNotes } from '../components/cart-lines.js';
import { pageHero, emptyState } from '../components/sections.js';

export const meta = () => ({ title: { bn: 'আপনার কার্ট', en: 'Your Cart' }, description: { bn: 'নির্বাচিত কোর্সগুলো দেখুন ও চেকআউটে যান।', en: 'Review your selected courses and proceed to checkout.' } });
export const rerenderOn = ['cartchange'];

export function render() {
  const lines = cart.lines();
  const totals = cart.totals();
  const body = lines.length
    ? `<div class="cart-layout">
        <ul class="cart-lines cart-lines--page">${lines.map((l) => cartLineHtml(l)).join('')}</ul>
        <aside class="summary">
          <h2>${esc(t('co_summary'))}</h2>
          <dl><div><dt>${esc(t('items'))}</dt><dd>${totals.count}</dd></div>
              <div><dt>${esc(t('subtotal'))}</dt><dd>${esc(money(totals.total))}</dd></div>
              <div class="summary__total"><dt>${esc(t('total'))}</dt><dd>${esc(money(totals.total))}</dd></div></dl>
          ${cartNotes(totals)}
          <a class="btn btn--primary btn--block btn--lg" href="${routes.checkout}">${esc(t('checkout'))} ${icon('arrow-right', 18)}</a>
          <a class="btn btn--outline btn--block" href="${routes.courses}">${esc(t('continue_shopping'))}</a>
        </aside></div>`
    : emptyState({ icon: 'cart', title: t('cart_empty'), text: t('cart_empty_hint'), cta: { href: routes.courses, label: t('explore_courses') } });
  return `${pageHero({ title: t('cart_title'), crumbs: [{ label: t('cart') }] })}<section class="section section--flush"><div class="container">${body}</div></section>`;
}
