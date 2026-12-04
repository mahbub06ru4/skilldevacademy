import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes } from '../core/routes.js';

export const sectionHead = ({ eyebrow, title, text, center = true }) => `
  <div class="section-head ${center ? 'section-head--center' : ''} reveal">
    ${eyebrow ? `<span class="eyebrow">${esc(tr(eyebrow))}</span>` : ''}
    <h2>${esc(tr(title))}</h2>
    ${text ? `<p>${esc(tr(text))}</p>` : ''}
  </div>`;

/** Inner-page banner with breadcrumb. crumbs: [{label, href?}] */
export function pageHero({ title, lead, crumbs = [], tone = 'light' }) {
  const all = [{ label: t('home'), href: routes.home }, ...crumbs];
  return `
  <section class="page-hero page-hero--${tone}">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol>
        ${all
          .map((c, i) =>
            i === all.length - 1 || !c.href
              ? `<li aria-current="page">${esc(c.label)}</li>`
              : `<li><a href="${c.href}">${esc(c.label)}</a>${icon('chevron-right', 14)}</li>`
          )
          .join('')}
      </ol></nav>
      <h1>${esc(tr(title))}</h1>
      ${lead ? `<p class="lead">${esc(tr(lead))}</p>` : ''}
    </div>
  </section>`;
}

export const checkList = (items, cls = '') =>
  `<ul class="check-list ${cls}">${items.map((i) => `<li>${icon('circle-check', 20)}<span>${esc(tr(i))}</span></li>`).join('')}</ul>`;

export const emptyState = ({ icon: ic, title, text, cta }) => `
  <div class="empty-state reveal">
    <span class="empty-icon">${icon(ic, 44)}</span>
    <h2>${esc(title)}</h2>
    <p>${esc(text)}</p>
    ${cta ? `<a class="btn btn--primary" href="${cta.href}">${esc(cta.label)}</a>` : ''}
  </div>`;
