import { SITE } from '../config.js';
import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes, coursesUrl } from '../core/routes.js';
import { ABOUT } from '../data/content.js';
import { CATEGORIES } from '../data/categories.js';
import { pageHero, checkList, sectionHead } from '../components/sections.js';

export const meta = () => ({
  title: ABOUT.title,
  description: { bn: 'SkillDev Academy একটি স্কিল ট্রেনিং একাডেমি — আমাদের লক্ষ্য, শেখানোর পদ্ধতি ও কোর্সসমূহ সম্পর্কে জানুন।', en: 'Learn about SkillDev Academy — our mission, how we teach and the courses we offer.' },
});

export function render() {
  const a = ABOUT;
  return `
  ${pageHero({ title: a.title, lead: a.lead, crumbs: [{ label: t('nav_about') }] })}
  <section class="section section--flush"><div class="container">
    <p class="tagline-banner reveal">${esc(tr(a.tagline))}</p>
    <div class="grid grid--4">${a.blocks.map((b, i) => `<div class="why-card reveal" style="--d:${i * 70}ms"><span class="why-card__icon">${icon(b.i, 24)}</span><h3>${esc(tr(b.t))}</h3><p>${esc(tr(b.d))}</p></div>`).join('')}</div>
  </div></section>

  <section class="section section--tint"><div class="container two-col two-col--center">
    <div class="reveal"><span class="eyebrow">${esc(tr(a.approachTitle))}</span><h2>${esc(tr(a.approachTitle))}</h2>${checkList(a.approach)}</div>
    <div class="note-card reveal">${icon('building', 26)}<h3>${esc(t('office_address'))}</h3><address>${esc(tr(SITE.office))}</address>
      <p>${esc(t('mode_note'))}</p><a class="btn btn--outline" href="${routes.contact}">${esc(t('contact_us'))}</a></div>
  </div></section>

  <section class="section"><div class="container">
    ${sectionHead({ title: { bn: 'আমরা যা শেখাই', en: 'What we teach' } })}
    <div class="grid grid--4">${CATEGORIES.map((c, i) => `<a class="cat-tile reveal" style="--d:${(i % 4) * 60}ms" href="${coursesUrl(c.id)}"><span class="mega__icon">${icon(c.icon, 22)}</span><strong>${esc(tr(c.name))}</strong><small>${esc(tr(c.levels))}</small></a>`).join('')}</div>
  </div></section>`;
}
