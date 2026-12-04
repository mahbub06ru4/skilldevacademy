import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { courseUrl } from '../core/routes.js';
import { cardPriceText } from '../core/pricing.js';
import { cart, favourites } from '../core/store.js';
import { CATEGORIES } from '../data/categories.js';
import { courseScene } from './illustrations.js';
import { activeModesText } from '../core/modes.js';

export const categoryOf = (course) => CATEGORIES.find((c) => c.id === course.cat);

export const favButton = (id, extra = '') => {
  const on = favourites.has(id);
  return `<button type="button" class="fav-btn ${on ? 'is-active' : ''} ${extra}" data-fav="${esc(id)}" aria-pressed="${on}"
    aria-label="${esc(on ? t('remove_fav') : t('add_fav'))}" title="${esc(on ? t('remove_fav') : t('add_fav'))}">${icon('heart', 20)}</button>`;
};

export const cartButtonInner = (id) =>
  cart.has(id) ? `${icon('check', 18)}<span>${esc(t('in_cart'))}</span>` : `${icon('cart', 18)}<span>${esc(t('add_cart'))}</span>`;

export function courseCard(c, { delay = 0 } = {}) {
  const cat = categoryOf(c);
  const href = courseUrl(c.id);
  return `
  <article class="card course-card reveal" style="--d:${delay}ms" data-course-card="${esc(c.id)}">
    <a class="course-card__art" href="${href}" tabindex="-1" aria-hidden="true">${courseScene(c)}</a>
    ${favButton(c.id, 'course-card__fav')}
    <div class="course-card__body">
      ${cat ? `<span class="badge">${icon(cat.icon, 14)} ${esc(tr(cat.name))}</span>` : ''}
      <h3 class="course-card__title"><a href="${href}">${esc(tr(c.title))}</a></h3>
      <p class="course-card__text">${esc(tr(c.short))}</p>
      <dl class="meta">
        <div><dt>${icon('globe', 15)}<span class="sr-only">${esc(t('mode'))}</span></dt><dd>${esc(activeModesText(c))}</dd></div>
        <div><dt>${icon('clock', 15)}<span class="sr-only">${esc(t('duration'))}</span></dt><dd>${esc(tr(c.duration))}</dd></div>
      </dl>
      <p class="course-card__price"><span class="label">${esc(t('fee'))}</span><strong>${esc(cardPriceText(c))}</strong></p>
      <div class="course-card__actions">
        <a class="btn btn--outline btn--sm" href="${href}">${esc(t('view_details'))}</a>
        <button type="button" class="btn btn--primary btn--sm ${cart.has(c.id) ? 'is-in-cart' : ''}" data-add-cart="${esc(c.id)}">${cartButtonInner(c.id)}</button>
      </div>
    </div>
  </article>`;
}
