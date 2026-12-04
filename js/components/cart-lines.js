import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr, money } from '../core/i18n.js';
import { courseUrl } from '../core/routes.js';
import { formatPrice } from '../core/pricing.js';
import { courseScene } from './illustrations.js';
import { isVariantOpen } from '../core/modes.js';

/** Shared cart line markup (drawer + cart page). `l` comes from cart.lines(). */
export function cartLineHtml(l, { compact = false } = {}) {
  const c = l.course;
  const id = esc(c.id);
  const variantSel = c.variants
    ? `<label class="sr-only" for="vsel-${compact ? 'd' : 'p'}-${id}">${esc(c.variantTitle ? tr(c.variantTitle) : t('variant'))}</label>
       <select class="select select--sm" id="vsel-${compact ? 'd' : 'p'}-${id}" data-variant-select="${id}">
         ${c.variants.map((v) => `<option value="${v.id}" ${v.id === l.variant ? 'selected' : ''} ${isVariantOpen(v) ? '' : 'disabled'}>${esc(tr(v.label))}${isVariantOpen(v) ? '' : ` — ${esc(t('mode_soon'))}`}</option>`).join('')}
       </select>`
    : '';
  const qty =
    c.qtyUnit === 'month'
      ? `<div class="qty" role="group" aria-label="${esc(t('qty_months'))}">
           <button type="button" data-qty-dec="${id}" aria-label="−" ${l.qty <= 1 ? 'disabled' : ''}>${icon('minus', 14)}</button>
           <output aria-live="polite">${l.qty}</output><span class="qty__unit">${esc(t('months'))}</span>
           <button type="button" data-qty-inc="${id}" aria-label="+" ${l.qty >= (c.maxQty ?? 24) ? 'disabled' : ''}>${icon('plus', 14)}</button>
         </div>`
      : '';
  return `
  <li class="cart-line ${compact ? 'cart-line--compact' : ''}" data-line="${id}">
    <a class="cart-line__art" href="${courseUrl(c.id)}" tabindex="-1" aria-hidden="true">${courseScene(c)}</a>
    <div class="cart-line__main">
      <a class="cart-line__title" href="${courseUrl(c.id)}">${esc(tr(c.title))}</a>
      ${variantSel}
      <div class="cart-line__unit">${esc(formatPrice(l.unit))}</div>
      ${qty}
    </div>
    <div class="cart-line__side">
      <strong>${l.subtotal === null ? esc(t('tbc')) : esc(money(l.subtotal))}</strong>
      <button type="button" class="link-btn link-btn--danger" data-remove-cart="${id}" aria-label="${esc(t('remove'))}: ${esc(tr(c.title))}">${icon('trash', 16)}<span class="sr-only-m">${esc(t('remove'))}</span></button>
    </div>
  </li>`;
}

export function cartNotes(totals) {
  return `${totals.hasUnpriced ? `<p class="note">${icon('info', 16)}<span>${esc(t('unpriced_note'))}</span></p>` : ''}
          ${totals.hasFrom ? `<p class="note">${icon('info', 16)}<span>${esc(t('from_note'))}</span></p>` : ''}`;
}
