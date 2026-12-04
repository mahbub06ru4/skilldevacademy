import { SITE } from '../config.js';
import { esc, qs } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes, freeUrl } from '../core/routes.js';
import { COURSES, getCourse } from '../core/pricing.js';
import { CONTACT } from '../data/content.js';
import { waLink, openWhatsApp } from '../core/whatsapp.js';
import { buildInquiryMessage } from '../services/order.js';
import { field, validate, liveClear, values, cleanMobile } from '../components/forms.js';
import { pageHero } from '../components/sections.js';

export const meta = () => ({
  title: CONTACT.title,
  description: { bn: 'SkillDev Academy-এর সাথে যোগাযোগ করুন — WhatsApp হটলাইন +880 1818-120900, অফিসের ঠিকানা: উত্তরা, ঢাকা।', en: 'Contact SkillDev Academy — WhatsApp hotline +880 1818-120900, office in Uttara, Dhaka.' },
});

export function render() {
  const c = CONTACT;
  return `
  ${pageHero({ title: c.title, lead: c.lead, crumbs: [{ label: t('nav_contact') }] })}
  <section class="section section--flush"><div class="container two-col two-col--form">
    <div>
      <a class="wa-card reveal" href="${waLink(tr(c.waText))}" target="_blank" rel="noopener noreferrer">
        <span class="wa-card__icon">${icon('whatsapp', 30)}</span>
        <span><strong>${esc(tr(c.wa))}</strong><span dir="ltr">${esc(SITE.whatsappDisplay)}</span></span>${icon('arrow-right', 22)}</a>

      <div class="info-card reveal"><h2>${esc(tr(c.introTitle))}</h2><p>${esc(tr(c.intro))}</p></div>

      <div class="info-card reveal"><h2>${icon('building', 22)} ${esc(tr(c.addressTitle))}</h2>
        <address>${esc(tr(SITE.office))}</address><p class="muted-note">${icon('info', 16)} ${esc(tr(c.addressNote))}</p></div>

      <div class="info-card reveal"><h2>${esc(tr(c.infoTitle))}</h2>
        <ul class="info-list">${c.info.map((i) => `<li>${icon(i.i, 20)}<span>${esc(tr(i.t))}${i.i === 'whatsapp' ? ` — <bdi dir="ltr">${esc(SITE.whatsappDisplay)}</bdi>` : ''}</span></li>`).join('')}</ul></div>

      <div class="grid grid--2 reveal">
        <div class="mini-card"><h3>${icon('book', 20)} ${esc(tr(c.inquiryTitle))}</h3><p>${esc(tr(c.inquiryText))}</p></div>
        <div class="mini-card"><h3>${icon('sparkles', 20)} ${esc(tr(c.freeTitle))}</h3><p>${esc(tr(c.freeText))}</p><a class="link-arrow" href="${freeUrl()}">${esc(t('book_free_class'))} ${icon('arrow-right', 16)}</a></div>
      </div>
    </div>

    <div class="form-card reveal" id="form">
      <h2>${esc(tr(c.formTitle))}</h2>
      <form id="contact-form" novalidate>
        ${field('kind', t('f_type'), 'select', { options: [{ v: 'inquiry', l: t('f_type_inquiry') }, { v: 'free', l: t('f_type_free') }, { v: 'general', l: t('f_general') }] })}
        ${field('name', t('f_name'), 'text', { required: true, autocomplete: 'name' })}
        ${field('mobile', t('f_mobile'), 'tel', { required: true, autocomplete: 'tel', placeholder: '01XXXXXXXXX', dir: 'ltr' })}
        ${field('course', t('f_course'), 'select', { optional: true, options: [{ v: '', l: t('f_select') }, ...COURSES.map((x) => ({ v: x.id, l: tr(x.title) }))] })}
        ${field('message', t('f_message'), 'textarea', { required: true, rows: 4 })}
        <button class="btn btn--wa btn--block btn--lg" type="submit">${icon('whatsapp', 20)} ${esc(t('f_send_whatsapp'))}</button>
        <p class="field__hint">${esc(t('f_whatsapp_note'))}</p>
      </form>
      <div class="sent" id="contact-sent" hidden>${icon('circle-check', 28)}<p>${esc(t('co_sent_text'))}</p></div>
    </div>
  </div></section>`;
}

export function mount(root) {
  const form = root.querySelector('#contact-form');
  const pre = qs('course');
  if (pre && [...form.elements.course.options].some((o) => o.value === pre)) form.elements.course.value = pre;
  liveClear(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const v = values(form);
    const c = getCourse(v.course);
    openWhatsApp(buildInquiryMessage({ kind: v.kind, name: v.name.trim(), mobile: cleanMobile(v.mobile), courseTitle: c?.title.en, message: v.message.trim() }));
    root.querySelector('#contact-sent').hidden = false;
  });
}
