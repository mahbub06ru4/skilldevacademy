import { SITE } from '../config.js';
import { esc, qs } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr, money } from '../core/i18n.js';
import { routes, courseUrl, coursesUrl, freeUrl, contactUrl } from '../core/routes.js';
import { getCourse, priceText, defaultVariant, variantOf, unitPrice } from '../core/pricing.js';
import { MODES, modeName, isModeOpen, isVariantOpen, activeModesText } from '../core/modes.js';
import { cart } from '../core/store.js';
import { waLink } from '../core/whatsapp.js';
import { CATEGORIES } from '../data/categories.js';
import { courseCard, favButton, cartButtonInner } from '../components/course-card.js';
import { courseScene } from '../components/illustrations.js';
import { accordion } from '../components/faq.js';
import { studentBenefits } from '../components/student-benefits.js';
import { pageHero, checkList, emptyState } from '../components/sections.js';

const current = () => getCourse(qs('id'));

export const meta = () => {
  const c = current();
  if (!c) return { title: { bn: 'কোর্স পাওয়া যায়নি', en: 'Course not found' }, description: { bn: '', en: '' } };
  return { title: c.title, description: c.short };
};

/* pick the option to preselect: ?pkg=, else what is in the cart, else first open option */
function initialVariant(c) {
  if (!c.variants) return null;
  const wanted = qs('pkg') ?? cart.items().find((i) => i.id === c.id)?.variant;
  const v = c.variants.find((x) => x.id === wanted && isVariantOpen(x));
  return v?.id ?? defaultVariant(c);
}

/** Offer notice. offer.until ('YYYY-MM-DD') hides the offer after that day ends in Bangladesh time (UTC+6). */
export function offerActive(c) {
  if (!c.offer) return false;
  if (!c.offer.until) return true;
  const end = Date.parse(`${c.offer.until}T23:59:59+06:00`);
  return Number.isNaN(end) || Date.now() <= end;
}

function offerHtml(c) {
  if (!offerActive(c)) return '';
  const o = c.offer;
  return `<div class="notice notice--info offer" role="note"><div>
    <p><strong>${esc(tr(o.text))}</strong></p>
    ${o.was && o.wasLabel ? `<p class="offer__was">${esc(tr(o.wasLabel ?? { bn: 'রেগুলার ফি', en: 'Regular fee' }))}: <s>${esc(money(o.was))}</s></p>` : ''}
    ${o.points ? `<ul class="check-list offer__points">${o.points.map((x) => `<li>${icon('circle-check', 20)}<span>${esc(tr(x))}</span></li>`).join('')}</ul>` : ''}
    ${o.note ? `<p class="offer__note">${esc(tr(o.note))}</p>` : ''}
  </div></div>`;
}

function feesTable(c) {
  if (!c.variants) return '';
  return `<table class="fee-table"><tbody>${c.variants
    .map(
      (v) => `<tr class="${isVariantOpen(v) ? '' : 'is-soon'}"><th scope="row">${esc(tr(v.label))}${isVariantOpen(v) ? '' : ` <span class="badge badge--muted">${esc(t('mode_soon'))}</span>`}</th>
        <td>${esc(money(v.amount))}${v.from ? ` <small>${esc(t('from'))}</small>` : ''}${v.unit === 'course' ? ` <small>/ ${esc(t('per_course'))}</small>` : ''}</td></tr>`
    )
    .join('')}</tbody></table>`;
}

function sidebar(c, vid) {
  const cat = CATEGORIES.find((x) => x.id === c.cat);
  const unit = unitPrice(c, vid);
  const priceUnknown = !unit;
  return `
  <aside class="buy-card" aria-label="${esc(t('cd_selected_fee'))}">
    <div class="buy-card__art">${courseScene(c)}</div>
    <div class="buy-card__body">
      <p class="buy-card__label">${esc(t('cd_selected_fee'))}</p>
      <p class="buy-card__price" data-live-price>${esc(priceText(c, vid))}</p>
      ${priceUnknown ? `<p class="buy-card__hint">${esc(t('cd_enquire_price'))}</p>` : ''}
      ${
        c.variants
          ? `<label class="field__label" for="variant-select">${esc(tr(c.variantTitle ?? { bn: 'অপশন', en: 'Option' }))}</label>
             <select class="select" id="variant-select">${c.variants
               .map((v) => `<option value="${v.id}" ${v.id === vid ? 'selected' : ''} ${isVariantOpen(v) ? '' : 'disabled'}>${esc(tr(v.label))}${isVariantOpen(v) ? '' : ` — ${esc(t('mode_soon'))}`}</option>`)
               .join('')}</select>
             ${c.variantNote ? `<p class="buy-card__hint">${esc(tr(c.variantNote))}</p>` : ''}`
          : ''
      }
      <ul class="facts">
        <li>${icon('clock', 18)}<span><small>${esc(t('duration'))}</small>${esc(tr(c.duration))}</span></li>
        <li>${icon('globe', 18)}<span><small>${esc(t('mode'))}</small>${esc(activeModesText(c))}</span></li>
        ${c.qtyUnit === 'month' ? `<li>${icon('calendar', 18)}<span><small>${esc(t('qty_months'))}</small>${esc(tr({ bn: 'কার্টে মাসের সংখ্যা বদলানো যায়', en: 'Adjust months in the cart' }))}</span></li>` : ''}
        ${cat ? `<li>${icon(cat.icon, 18)}<span><small>${esc(t('categories'))}</small>${esc(tr(cat.name))}</span></li>` : ''}
      </ul>
      <button type="button" class="btn btn--primary btn--block btn--lg" data-enroll="${esc(c.id)}">${esc(t('enroll_now'))} ${icon('arrow-right', 18)}</button>
      <div class="buy-card__row">
        <button type="button" class="btn btn--outline ${cart.has(c.id) ? 'is-in-cart' : ''}" data-add-cart="${esc(c.id)}" ${c.variants ? 'data-variant-source="#variant-select"' : ''}>${cartButtonInner(c.id)}</button>
        ${favButton(c.id, 'fav-btn--box')}
      </div>
      ${c.freeClass ? `<a class="btn btn--accent btn--block" href="${freeUrl(c.id)}">${icon('sparkles', 18)} ${esc(t('cd_free_cta'))}</a>` : ''}
      ${c.id === 'abacus' ? `<a class="btn btn--outline btn--block" href="${routes.abacusSim}">${icon('abacus', 18)} ${esc(t('sim_try'))}</a>` : ''}
      <a class="btn btn--wa btn--block" href="${waLink(`Hello SkillDev Academy, I want to know more about: ${c.title.en}`)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 18)} ${esc(t('whatsapp_us'))}</a>
    </div>
  </aside>`;
}

function curriculum(c) {
  const many = c.curriculum.length >= 6;
  return `<ol class="curriculum ${many ? 'curriculum--grid' : ''}">${c.curriculum
    .map(
      (m, i) => `<li class="cur reveal" style="--d:${(i % 4) * 50}ms"><span class="cur__no">${i + 1}</span>
        <div><h3>${esc(tr(m.t))}${m.meta ? ` <small class="cur__meta">${esc(tr(m.meta))}</small>` : ''}</h3>
        <ul>${m.items.map((it) => `<li>${esc(tr(it))}</li>`).join('')}</ul></div></li>`
    )
    .join('')}</ol>${c.curriculumNote ? `<p class="muted-note">${icon('info', 16)} ${esc(tr(c.curriculumNote))}</p>` : ''}`;
}

function modesBlock(c) {
  return `
  <div class="mode-grid">${MODES.map((m) => {
    const planned = c.modes?.includes(m);
    const open = planned && isModeOpen(m);
    return `<div class="mode-tile ${open ? 'is-open' : 'is-soon'}">
      <span class="mode-tile__icon">${icon(m === 'online' ? 'laptop' : m === 'offline' ? 'building' : 'layers', 22)}</span>
      <strong>${esc(modeName(m))}</strong>
      <span class="badge ${open ? 'badge--success' : 'badge--muted'}">${esc(open ? t('mode_available') : t('mode_soon'))}</span></div>`;
  }).join('')}</div>
  ${c.variants?.some((v) => v.mode) ? feesTable(c) : ''}
  <p class="muted-note">${icon('info', 16)} ${esc(t('mode_note'))}</p>`;
}

export function render() {
  const c = current();
  if (!c) {
    return `${pageHero({ title: t('cd_not_found'), crumbs: [{ label: t('nav_courses'), href: routes.courses }] })}
      <section class="section"><div class="container">${emptyState({ icon: 'search', title: t('cd_not_found'), text: t('cd_not_found_text'), cta: { href: routes.courses, label: t('explore_courses') } })}</div></section>`;
  }
  const cat = CATEGORIES.find((x) => x.id === c.cat);
  const vid = initialVariant(c);
  const related = (c.related ?? []).map(getCourse).filter(Boolean);

  return `
  ${pageHero({ title: c.title, lead: c.short, crumbs: [{ label: t('nav_courses'), href: routes.courses }, ...(cat ? [{ label: tr(cat.name), href: coursesUrl(cat.id) }] : []), { label: tr(c.title) }] })}
  <section class="section section--flush">
    <div class="container detail">
      <div class="detail__main">
        ${c.notes?.length ? `<div class="notice notice--warn reveal">${icon('alert', 20)}<div><strong>${esc(t('cd_important'))}</strong>${c.notes.map((n) => `<p>${esc(tr(n))}</p>`).join('')}</div></div>` : ''}

        <section class="block reveal" id="overview"><h2>${esc(t('cd_overview'))}</h2><p>${esc(tr(c.overview))}</p>
          ${c.systems ? `<p class="tags"><strong>${esc(t('cd_systems'))}:</strong> ${c.systems.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</p>` : ''}
          ${c.languagesTaught ? `<p class="tags"><strong>${esc(t('cd_langs'))}:</strong> ${c.languagesTaught.map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</p>` : ''}
        </section>

        ${c.intro ? `<section class="block reveal" id="intro"><h2>${esc(tr(c.intro.title))}</h2>${c.intro.paras.map((p) => `<p>${esc(tr(p))}</p>`).join('')}</section>` : ''}

        ${c.feesTitle && c.variants ? `<section class="block reveal" id="fees"><h2>${esc(tr(c.feesTitle))}</h2>${offerHtml(c)}${feesTable(c)}</section>` : ''}

        ${c.id === 'abacus' ? `<div class="free-inline free-inline--lg reveal"><div>${icon('abacus', 28)}<div><strong>${esc(t('sim_promo_title'))}</strong><span>${esc(t('sim_promo_text'))}</span></div></div>
          <a class="btn btn--primary" href="${routes.abacusSim}">${esc(t('sim_try'))}</a></div>` : ''}

        <section class="block reveal" id="learn"><h2>${esc(t('cd_learn'))}</h2>${checkList(c.learn, 'check-list--grid')}</section>

        <section class="block" id="curriculum"><h2 class="reveal">${esc(t('cd_curriculum'))}${c.curriculumTitle ? ` — <span class="h2-sub">${esc(tr(c.curriculumTitle))}</span>` : ''}</h2>${curriculum(c)}</section>

        ${c.journey ? `<section class="block" id="journey"><h2 class="reveal">${esc(tr(c.journey.title))}</h2>${curriculum({ curriculum: c.journey.steps })}</section>` : ''}

        <section class="block reveal" id="outcomes"><h2>${esc(t('cd_outcomes'))}</h2>${checkList(c.outcomes)}</section>

        <div class="two-col">
          <section class="block reveal"><h2>${esc(t('cd_who'))}</h2>${checkList(c.whoFor)}</section>
          <section class="block reveal"><h2>${esc(t('cd_prereq'))}</h2>${checkList(c.prereq)}</section>
        </div>

        <section class="block reveal"><h2>${esc(t('cd_structure'))}</h2>${checkList(c.structure)}</section>

        <section class="block reveal"><h2>${esc(t('cd_availability'))}</h2>${modesBlock(c)}</section>

        ${c.cta ? `<section class="free-inline free-inline--lg reveal"><div>${icon('languages', 28)}<div><strong>${esc(tr(c.cta.title))}</strong><span>${esc(tr(c.cta.text))}</span></div></div>
          <button type="button" class="btn btn--primary btn--lg" data-enroll="${esc(c.id)}">${esc(tr(c.cta.label))}</button></section>` : ''}

        ${c.freeClass ? `<section class="free-inline free-inline--lg reveal"><div>${icon('sparkles', 28)}<div><strong>${esc(t('cd_free_title'))}</strong><span>${esc(tr(c.freeNote))}</span></div></div>
          <a class="btn btn--accent" href="${freeUrl(c.id)}">${esc(t('cd_free_cta'))}</a></section>` : ''}

        <div class="block">${studentBenefits({ compact: true })}</div>

        <section class="block reveal" id="faq"><h2>${esc(t('cd_faq'))}</h2>${accordion(c.faqs)}</section>
      </div>
      <div class="detail__side">${sidebar(c, vid)}</div>
    </div>
  </section>

  ${related.length ? `<section class="section section--tint"><div class="container"><div class="section-head reveal"><h2>${esc(t('cd_related'))}</h2></div>
    <div class="grid grid--courses">${related.map((r, i) => courseCard(r, { delay: i * 80 })).join('')}</div></div></section>` : ''}

  <div class="sticky-buy" aria-hidden="false">
    <div><strong>${esc(tr(c.title))}</strong><span data-live-price>${esc(priceText(c, vid))}</span></div>
    <button type="button" class="btn btn--primary" data-enroll="${esc(c.id)}">${esc(t('enroll_now'))}</button>
  </div>`;
}

export function mount(root) {
  const c = current();
  if (!c) return;
  const sel = root.querySelector('#variant-select');
  sel?.addEventListener('change', () => {
    root.querySelectorAll('[data-live-price]').forEach((el) => (el.textContent = priceText(c, sel.value)));
  });
  root.querySelectorAll('[data-enroll]').forEach((b) =>
    b.addEventListener('click', () => {
      cart.add(c.id, sel?.value);
      location.href = routes.checkout;
    })
  );
}

export const structuredData = () => {
  const c = current();
  if (!c) return [];
  const p = unitPrice(c, defaultVariant(c));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: c.title.en,
      description: c.short.en,
      url: `${SITE.domain}/pages/course.html?id=${c.id}`,
      provider: { '@type': 'EducationalOrganization', name: SITE.name, sameAs: SITE.domain },
      inLanguage: ['bn', 'en'],
      courseMode: 'online',
      ...(p ? { offers: { '@type': 'Offer', priceCurrency: 'BDT', price: String(p.amount), availability: 'https://schema.org/InStock' } } : {}),
    },
  ];
};
