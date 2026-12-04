import { esc, qs } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes, courseUrl } from '../core/routes.js';
import { COURSES, getCourse } from '../core/pricing.js';
import { FREE } from '../data/content.js';
import { openWhatsApp } from '../core/whatsapp.js';
import { buildInquiryMessage } from '../services/order.js';
import { field, validate, liveClear, values, cleanMobile } from '../components/forms.js';
import { pageHero, checkList } from '../components/sections.js';

export const meta = () => ({
  title: FREE.title,
  description: { bn: 'নির্বাচিত কোর্সে ফ্রি ইন্ট্রোডাক্টরি ক্লাস বুক করুন — ফর্ম পূরণ করে বা WhatsApp-এ যোগাযোগ করে।', en: 'Book a free introductory class for selected courses — via the form or WhatsApp.' },
});

const freeCourses = () => COURSES.filter((c) => c.freeClass);

export function render() {
  const pre = qs('course');
  return `
  ${pageHero({ title: FREE.title, lead: FREE.lead, crumbs: [{ label: t('nav_free') }] })}
  <section class="section section--flush"><div class="container two-col two-col--form">
    <div>
      <div class="reveal"><h2>${esc(tr(FREE.how))}</h2>
        <ol class="num-list">${FREE.steps.map((s, i) => `<li><span>${i + 1}</span>${esc(tr(s))}</li>`).join('')}</ol>
        <div class="notice notice--info">${icon('info', 20)}<span>${esc(tr(FREE.note))}</span></div></div>
      <div class="reveal mt-lg"><h3>${esc(tr(FREE.available))}</h3>
        <ul class="link-list">${freeCourses().map((c) => `<li><a href="${courseUrl(c.id)}">${icon('chevron-right', 16)}${esc(tr(c.title))}</a></li>`).join('')}</ul></div>
    </div>
    <div class="form-card reveal">
      <h2>${icon('sparkles', 22)} ${esc(t('book_free_class'))}</h2>
      <form id="free-form" novalidate>
        ${field('name', t('f_name'), 'text', { required: true, autocomplete: 'name' })}
        ${field('mobile', t('f_mobile'), 'tel', { required: true, autocomplete: 'tel', placeholder: '01XXXXXXXXX', dir: 'ltr' })}
        ${field('course', t('f_course'), 'select', { required: true, options: [{ v: '', l: t('f_select') }, ...freeCourses().map((c) => ({ v: c.id, l: tr(c.title) })), { v: 'other', l: tr({ bn: 'এখনো ঠিক করিনি', en: 'Not decided yet' }) }] })}
        ${field('time', t('f_time'), 'text', { optional: true, placeholder: tr({ bn: 'যেমন: সন্ধ্যা ৬টা, শুক্রবার', en: 'e.g. Friday evening' }) })}
        ${field('message', t('f_message'), 'textarea', { optional: true, rows: 3 })}
        <button class="btn btn--wa btn--block btn--lg" type="submit">${icon('whatsapp', 20)} ${esc(t('f_send_whatsapp'))}</button>
        <p class="field__hint">${esc(t('f_whatsapp_note'))}</p>
      </form>
      <div class="sent" id="free-sent" hidden>${icon('circle-check', 28)}<p>${esc(t('co_sent_text'))}</p></div>
    </div>
  </div></section>`;
}

export function mount(root) {
  const form = root.querySelector('#free-form');
  const pre = qs('course');
  if (pre && form.elements.course && [...form.elements.course.options].some((o) => o.value === pre)) form.elements.course.value = pre;
  liveClear(form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    const v = values(form);
    const c = getCourse(v.course);
    openWhatsApp(buildInquiryMessage({ kind: 'free', name: v.name.trim(), mobile: cleanMobile(v.mobile), courseTitle: c ? c.title.en : 'Not decided', time: v.time?.trim(), message: v.message?.trim() }));
    root.querySelector('#free-sent').hidden = false;
  });
}
