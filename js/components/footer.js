import { SITE, url } from '../config.js';
import { icon } from '../core/icons.js';
import { t, tr, getLang, setLang } from '../core/i18n.js';
import { CATEGORIES } from '../data/categories.js';
import { routes, courseUrl, coursesUrl } from '../core/routes.js';
import { waLink } from '../core/whatsapp.js';
import { esc } from '../core/dom.js';

export function renderFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;
  const socials = [
    SITE.social.whatsapp && { n: 'WhatsApp', i: 'whatsapp', h: waLink() },
    SITE.social.facebook && { n: 'Facebook', i: 'facebook', h: SITE.social.facebook },
    SITE.social.youtube && { n: 'YouTube', i: 'youtube', h: SITE.social.youtube },
    SITE.social.linkedin && { n: 'LinkedIn', i: 'linkedin', h: SITE.social.linkedin },
  ].filter(Boolean);

  host.innerHTML = `
  <footer class="site-footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <a href="${routes.home}" class="brand" aria-label="SkillDev Academy">
          <img src="${url('assets/logo/skilldev-logo.png')}" alt="SkillDev Academy" width="150" height="150" loading="lazy" decoding="async"></a>
        <p>${esc(t('footer_about'))}</p>
        <p class="footer__tagline">${esc(t('footer_tagline'))}</p>
        <ul class="social" aria-label="${esc(t('follow_us'))}">
          ${socials.map((s) => `<li><a href="${s.h}" target="_blank" rel="noopener noreferrer" aria-label="${s.n}">${icon(s.i, 20)}</a></li>`).join('')}
        </ul>
      </div>
      <nav class="footer__col" aria-label="${esc(t('quick_links'))}">
        <h2>${esc(t('quick_links'))}</h2>
        <ul>
          <li><a href="${routes.home}">${esc(t('nav_home'))}</a></li>
          <li><a href="${routes.about}">${esc(t('nav_about'))}</a></li>
          <li><a href="${routes.courses}">${esc(t('nav_courses'))}</a></li>
          <li><a href="${routes.free}">${esc(t('nav_free'))}</a></li>
          <li><a href="${routes.founder}">${esc(t('nav_founder'))}</a></li>
          <li><a href="${routes.contact}">${esc(t('nav_contact'))}</a></li>
          <li><a href="${routes.careers}">${esc(t('nav_careers'))}</a></li>
        </ul>
      </nav>
      <nav class="footer__col" aria-label="${esc(t('popular_courses'))}">
        <h2>${esc(t('popular_courses'))}</h2>
        <ul>
          ${[
            ['abacus', courseUrl('abacus')],
            ['phonics', courseUrl('phonics')],
            ['language', coursesUrl('language')],
            ['visa', courseUrl('visa')],
            ['ticketing', courseUrl('ticketing')],
            ['programming', courseUrl('school-programming')],
            ['software', courseUrl('software')],
          ]
            .map(([id, href]) => `<li><a href="${href}">${esc(tr(CATEGORIES.find((c) => c.id === id).name))}</a></li>`)
            .join('')}
        </ul>
      </nav>
      <div class="footer__col">
        <h2>${esc(t('footer_contact'))}</h2>
        <ul>
          <li><a class="footer__wa" href="${waLink()}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 18)}<span>${esc(t('whatsapp_hotline'))}<br><strong dir="ltr">${esc(SITE.whatsappDisplay)}</strong></span></a></li>
          <li class="footer__addr">${icon('building', 18)}<span>${esc(t('office_address'))}<br><address>${esc(tr(SITE.office))}</address></span></li>
          <li><a href="${routes.contact}">${esc(t('contact_us'))}</a></li>
          <li><a href="${routes.checkout}">${esc(t('course_enrollment'))}</a></li>
          <li><a href="${routes.checkout}#payment">${esc(t('payment_info'))}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <div class="container footer__bottom-row">
        <p>${esc(t('copyright').replace('{y}', new Date().getFullYear()))}</p>
        <div class="lang-toggle" role="group" aria-label="${esc(t('lang_switch'))}">
          <button type="button" data-lang="bn" aria-pressed="${getLang() === 'bn'}" lang="bn">বাংলা</button>
          <button type="button" data-lang="en" aria-pressed="${getLang() === 'en'}" lang="en">English</button>
        </div>
        <ul>
          <li><a href="${routes.privacy}">${esc(t('privacy'))}</a></li>
          <li><a href="${routes.terms}">${esc(t('terms'))}</a></li>
          <li><a href="${routes.refund}">${esc(t('refund'))}</a></li>
        </ul>
      </div>
    </div>
  </footer>`;
  host.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
}
