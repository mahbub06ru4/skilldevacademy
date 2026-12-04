import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes } from '../core/routes.js';
import { LEGAL } from '../data/content.js';
import { pageHero } from '../components/sections.js';

const kind = () => document.body.dataset.page;
export const meta = () => ({ title: LEGAL[kind()].title, description: LEGAL[kind()].sections[0].p });

export function render() {
  const d = LEGAL[kind()];
  return `${pageHero({ title: d.title, crumbs: [{ label: tr(d.title) }] })}
  <section class="section section--flush"><div class="container container--narrow prose">
    <div class="notice notice--warn">${icon('alert', 20)}<span>${esc(tr(d.draft))}</span></div>
    ${d.sections.map((s) => `<section class="reveal"><h2>${esc(tr(s.h))}</h2><p>${esc(tr(s.p))}</p></section>`).join('')}
    <p class="muted-note">${icon('info', 16)} <a href="${routes.contact}">${esc(t('contact_us'))}</a></p>
  </div></section>`;
}
