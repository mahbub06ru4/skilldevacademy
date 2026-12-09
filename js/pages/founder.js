import { SITE, url } from '../config.js';
import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes, contactUrl } from '../core/routes.js';
import { FOUNDER, BADGES } from '../data/content.js';
import { pageHero, sectionHead } from '../components/sections.js';

export const meta = () => ({
  title: { bn: 'ফাউন্ডার প্রোফাইল — ইঞ্জি. মাহবুব মাহি', en: 'Founder Profile — Eng. Mahbub Mahi' },
  description: FOUNDER.intro,
});

const card = (ic, title, items) => `
  <section class="profile-card reveal"><h3>${icon(ic, 22)} ${esc(tr(title))}</h3>
    <ul>${items.map((i) => `<li>${icon('circle-check', 18)}<span>${esc(tr(i))}</span></li>`).join('')}</ul></section>`;

export function render() {
  const f = FOUNDER;
  return `
  ${pageHero({ title: f.name, lead: f.role, crumbs: [{ label: t('nav_founder') }] })}
  <section class="section section--flush"><div class="container founder">
    <div class="founder__side reveal">
      <div class="portrait portrait--lg"><span>MM</span>
        ${SITE.founderPhoto ? `<img src="${url(SITE.founderPhoto)}" alt="${esc(tr(f.name))}" decoding="async" onerror="this.remove()">` : ''}</div>
      <p class="portrait__note">${icon('info', 14)} ${esc(tr(f.portraitNote))}</p>
      <h2 class="founder__name">${esc(tr(f.name))}</h2>
      <p class="founder__role">${esc(tr(f.role))}</p>
      <a class="btn btn--primary btn--block" href="${contactUrl()}">${esc(tr(f.cta))}</a>
    </div>
    <div class="founder__main">
      <p class="founder__intro reveal">${esc(tr(f.intro))}</p>
      <ul class="badges badges--lg reveal">${BADGES.map((b) => `<li class="cred"><span class="cred__icon">${icon(b.i, 20)}</span>${esc(tr(b.t))}</li>`).join('')}</ul>
      <div class="profile-grid">
        ${card('cap', f.academicTitle, f.academic)}
        ${card('users', f.trainingTitle, f.training)}
        ${card('briefcase', f.proTitle, f.pro)}
        <section class="profile-card reveal"><h3>${icon('target', 22)} ${esc(tr(f.skillsTitle))}</h3>
          <ul class="skill-list">${f.skills.map((s) => `<li>${icon(s.i, 18)}<span>${esc(tr(s.t))}</span></li>`).join('')}</ul>
          <p class="muted-note">${esc(tr(f.skillsNote))}</p></section>
      </div>
    </div>
  </div></section>

  <section class="section section--tint"><div class="container container--narrow">
    ${sectionHead({ title: f.timelineTitle, text: f.timelineNote })}
    <ol class="timeline">${f.timeline.map((s, i) => `<li class="timeline__item reveal" style="--d:${i * 50}ms"><span class="timeline__dot"></span><div><h3>${esc(tr(s.t))}</h3><p>${esc(tr(s.d))}</p></div></li>`).join('')}</ol>
  </div></section>`;
}
