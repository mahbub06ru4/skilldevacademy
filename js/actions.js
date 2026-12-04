/**
 * Global delegated click/change handlers: favourites, cart, quantity, variants.
 * Pages only need to emit the data-* attributes — no per-page wiring required.
 */
import { t, tr } from './core/i18n.js';
import { cart, favourites } from './core/store.js';
import { getCourse, courseCartLabel } from './core/pricing.js';
import { toast } from './core/toast.js';
import { cartButtonInner } from './components/course-card.js';
import { syncCounts } from './components/header.js';

export function syncButtons() {
  document.querySelectorAll('[data-fav]').forEach((b) => {
    const on = favourites.has(b.dataset.fav);
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
    const label = on ? t('remove_fav') : t('add_fav');
    b.setAttribute('aria-label', label);
    b.title = label;
    const txt = b.querySelector('[data-fav-label]');
    if (txt) txt.textContent = label;
  });
  document.querySelectorAll('[data-add-cart]').forEach((b) => {
    const inCart = cart.has(b.dataset.addCart);
    b.classList.toggle('is-in-cart', inCart);
    b.innerHTML = cartButtonInner(b.dataset.addCart);
  });
}

export function initActions() {
  document.addEventListener('click', (e) => {
    const fav = e.target.closest('[data-fav]');
    if (fav) {
      e.preventDefault();
      const on = favourites.toggle(fav.dataset.fav);
      toast(on ? t('toast_fav_added') : t('toast_fav_removed'), on ? 'success' : 'info');
      return;
    }
    const add = e.target.closest('[data-add-cart]');
    if (add) {
      e.preventDefault();
      const id = add.dataset.addCart;
      const sel = add.dataset.variantSource ? document.querySelector(add.dataset.variantSource) : null;
      const res = cart.add(id, sel?.value);
      const course = getCourse(id);
      const label = course ? courseCartLabel(course, cart.items().find((i) => i.id === id)?.variant) : '';
      if (res === 'added') toast(`${t('toast_cart_added')}: ${label}`);
      else if (res === 'updated') toast(`${t('toast_cart_updated')}: ${label}`);
      else toast(t('toast_cart_exists'), 'info');
      return;
    }
    const rm = e.target.closest('[data-remove-cart]');
    if (rm) {
      cart.remove(rm.dataset.removeCart);
      toast(t('toast_cart_removed'), 'info');
      return;
    }
    const inc = e.target.closest('[data-qty-inc]');
    if (inc) {
      const id = inc.dataset.qtyInc;
      cart.setQty(id, (cart.items().find((i) => i.id === id)?.qty ?? 1) + 1);
      return;
    }
    const dec = e.target.closest('[data-qty-dec]');
    if (dec) {
      const id = dec.dataset.qtyDec;
      cart.setQty(id, (cart.items().find((i) => i.id === id)?.qty ?? 1) - 1);
    }
  });

  document.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-variant-select]');
    if (sel) cart.setVariant(sel.dataset.variantSelect, sel.value);
  });

  const refresh = () => {
    syncCounts();
    syncButtons();
  };
  window.addEventListener('cartchange', refresh);
  window.addEventListener('favchange', refresh);
}
