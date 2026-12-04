import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes, courseUrl } from '../core/routes.js';
import { getCourse, cardPriceText } from '../core/pricing.js';
import { cart, favourites } from '../core/store.js';
import { toast } from '../core/toast.js';
import { courseScene } from '../components/illustrations.js';
import { pageHero, emptyState } from '../components/sections.js';

export const meta = () => ({ title: { bn: 'প্রিয় কোর্সসমূহ', en: 'Favourite Courses' }, description: { bn: 'আপনার সংরক্ষিত প্রিয় কোর্সের তালিকা।', en: 'Your saved favourite courses.' } });
export const rerenderOn = ['favchange'];

export function render() {
  const courses = favourites.ids().map(getCourse).filter(Boolean);
  const body = courses.length
    ? `<ul class="cart-lines cart-lines--page">${courses
        .map(
          (c) => `<li class="cart-line" data-line="${esc(c.id)}">
            <a class="cart-line__art" href="${courseUrl(c.id)}" tabindex="-1" aria-hidden="true">${courseScene(c)}</a>
            <div class="cart-line__main"><a class="cart-line__title" href="${courseUrl(c.id)}">${esc(tr(c.title))}</a>
              <p class="cart-line__desc">${esc(tr(c.short))}</p><div class="cart-line__unit">${esc(cardPriceText(c))}</div></div>
            <div class="cart-line__side cart-line__side--row">
              ${cart.has(c.id) ? `<span class="badge badge--success">${icon('check', 14)} ${esc(t('in_cart'))}</span>` : `<button type="button" class="btn btn--primary btn--sm" data-move-cart="${esc(c.id)}">${icon('cart', 16)} ${esc(t('move_to_cart'))}</button>`}
              <button type="button" class="link-btn link-btn--danger" data-fav="${esc(c.id)}" aria-label="${esc(t('remove_fav'))}">${icon('trash', 16)}<span>${esc(t('remove'))}</span></button>
            </div></li>`
        )
        .join('')}</ul>`
    : emptyState({ icon: 'heart', title: t('fav_empty'), text: t('fav_empty_hint'), cta: { href: routes.courses, label: t('explore_courses') } });
  return `${pageHero({ title: t('fav_title'), crumbs: [{ label: t('favourites') }] })}<section class="section section--flush"><div class="container">${body}</div></section>`;
}

export function mount(root) {
  root.querySelector('.cart-lines')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-move-cart]');
    if (!b) return;
    const id = b.dataset.moveCart;
    cart.add(id);
    favourites.remove(id);
    toast(t('toast_moved'));
  });
}
