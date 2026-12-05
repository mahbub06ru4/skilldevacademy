import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { tr } from '../core/i18n.js';
import { routes } from '../core/routes.js';
import { BENEFITS } from '../data/benefits.js';

/** "Exclusive Free Student Benefits" panel. `compact` drops the call-to-action (used on course pages). */
export function studentBenefits({ compact = false } = {}) {
  const b = BENEFITS;
  return `
  <section class="benefits ${compact ? 'benefits--compact' : ''} reveal" aria-label="${esc(tr(b.title))}">
    <header class="benefits__head">
      <span class="eyebrow eyebrow--pill">${icon('sparkles', 14)} ${esc(tr(b.eyebrow))}</span>
      <h2>${esc(tr(b.title))}</h2>
      <p>${esc(tr(b.text))}</p>
    </header>
    <div class="benefits__apps">
      ${b.apps
        .map(
          (a) => `
      <article class="app-card">
        <div class="app-card__top">
          <span class="app-icon app-icon--${a.tone}" aria-hidden="true">${icon(a.i, 34)}</span>
          <div class="app-card__id"><h3>${esc(tr(a.name))}</h3><small>${icon('smartphone', 14)} ${esc(tr(a.tag))}</small></div>
        </div>
        <p>${esc(tr(a.desc))}</p>
        <span class="app-card__free">${icon('sparkles', 15)} ${esc(tr(b.free))}</span>
      </article>`
        )
        .join('')}
    </div>
    <ul class="benefits__access">${b.access.map((x) => `<li>${icon(x.i, 18)}<span>${esc(tr(x.t))}</span></li>`).join('')}</ul>
    <p class="benefits__note">${icon('info', 14)} ${esc(tr(b.note))}</p>
    ${compact ? '' : `<p class="benefits__cta"><a class="btn btn--primary" href="${routes.courses}">${esc(tr(b.cta))} ${icon('arrow-right', 18)}</a></p>`}
  </section>`;
}
