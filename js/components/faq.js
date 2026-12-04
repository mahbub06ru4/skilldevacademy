import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { tr } from '../core/i18n.js';

let uid = 0;
/** Accessible accordion. items: [{q:{bn,en}, a:{bn,en}}] */
export function accordion(items) {
  const base = `acc${++uid}`;
  return `<div class="accordion" data-accordion>${items
    .map(
      (it, i) => `
    <div class="accordion__item">
      <h3 class="accordion__h"><button type="button" class="accordion__btn" aria-expanded="false" aria-controls="${base}-p${i}" id="${base}-b${i}">
        <span>${esc(tr(it.q))}</span>${icon('chevron-down', 20)}</button></h3>
      <div class="accordion__panel" id="${base}-p${i}" role="region" aria-labelledby="${base}-b${i}"><div><p>${esc(tr(it.a))}</p></div></div>
    </div>`
    )
    .join('')}</div>`;
}

/** One delegated listener for all accordions (call once). */
export function initAccordions() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.accordion__btn');
    if (!btn) return;
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.closest('.accordion__item').classList.toggle('is-open', !open);
  });
}
