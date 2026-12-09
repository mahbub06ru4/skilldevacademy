import { SITE, url } from '../config.js';
import { esc } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr, money } from '../core/i18n.js';
import { routes, courseUrl, coursesUrl, freeUrl } from '../core/routes.js';
import { cardPriceText, getCourse, COURSES } from '../core/pricing.js';
import { cart } from '../core/store.js';
import { HOME, FAQ_GENERAL, BADGES } from '../data/content.js';
import { courseCard, favButton, cartButtonInner } from '../components/course-card.js';
import { courseScene } from '../components/illustrations.js';
import { accordion } from '../components/faq.js';
import { sectionHead, checkList } from '../components/sections.js';
import { activeModesText } from '../core/modes.js';
import { studentBenefits } from '../components/student-benefits.js';

export const meta = () => ({
  title: { bn: 'SkillDev Academy — দক্ষতা দিয়ে গড়ুন ভবিষ্যৎ', en: 'SkillDev Academy — Build your future with skills' },
  description: {
    bn: 'অ্যাবাকাস, ফনিক্স, ভাষা, ভিসা প্রসেস, এয়ার টিকেটিং, প্রোগ্রামিং ও সফটওয়্যার ডেভেলপমেন্টের অনলাইন প্রশিক্ষণ। ফ্রি ইন্ট্রোডাক্টরি ক্লাসের সুযোগ।',
    en: 'Online training in abacus, phonics, languages, visa processing, air ticketing, programming and software development. Free introductory classes available.',
  },
});

function heroArt() {
  const h = HOME.hero;
  return `
  <div class="hero-art" aria-hidden="true">
    <div class="hero-art__disc"></div>
    <div class="hero-art__screen">
      <div class="screen__bar"><i></i><i></i><i></i><span>${esc(tr(h.live))}</span></div>
      <div class="screen__body">
        <img src="${url('assets/logo/skilldev-mark.png')}" alt="" width="120" height="105" decoding="async">
        <div class="screen__lines"><b></b><b></b><b></b></div>
        <div class="screen__progress"><span>${esc(tr(h.lesson))}</span><div><i></i></div></div>
      </div>
    </div>
    <span class="chip chip--a">${icon('abacus', 22)}<b>${esc(tr(h.chips[0]))}</b></span>
    <span class="chip chip--b">${icon('code', 22)}<b>${esc(tr(h.chips[1]))}</b></span>
    <span class="chip chip--c">${icon('languages', 22)}<b>${esc(tr(h.chips[2]))}</b></span>
    <span class="chip chip--d">${icon('plane', 22)}<b>${esc(tr(h.chips[3]))}</b></span>
    <span class="live-dot"><i></i>${esc(tr(h.live))}</span>
  </div>`;
}

function flagshipCard(id, points) {
  const c = getCourse(id);
  return `
  <article class="flagship reveal" data-course-card="${id}">
    <a class="flagship__art" href="${courseUrl(id)}" tabindex="-1" aria-hidden="true">${courseScene(c)}</a>
    <div class="flagship__body">
      <div class="flagship__top"><span class="badge badge--accent">${icon('sparkles', 14)} ${esc(tr(HOME.flagship.eyebrow))}</span>${favButton(id)}</div>
      <h3><a href="${courseUrl(id)}">${esc(tr(c.title))}</a></h3>
      <p>${esc(tr(c.short))}</p>
      ${checkList(points)}
      <p class="flagship__meta"><span>${icon('globe', 16)} ${esc(activeModesText(c))}</span><span>${icon('clock', 16)} ${esc(tr(c.duration))}</span>
        <strong>${esc(cardPriceText(c))}</strong></p>
      <div class="flagship__actions">
        <a class="btn btn--accent" href="${freeUrl(id)}">${icon('sparkles', 18)} ${esc(t('book_free_class'))}</a>
        <a class="btn btn--outline" href="${courseUrl(id)}">${esc(t('view_details'))}</a>
        <button type="button" class="btn btn--ghost ${cart.has(id) ? 'is-in-cart' : ''}" data-add-cart="${id}">${cartButtonInner(id)}</button>
        ${id === 'abacus' ? `<a class="btn btn--outline" href="${routes.abacusSim}">${icon('abacus', 18)} ${esc(t('sim_try'))}</a>` : ''}
      </div>
    </div>
  </article>`;
}

export function render() {
  const h = HOME;
  const order = ['abacus', 'phonics', 'chinese', 'korean', 'japanese', 'visa', 'ticketing', 'school-programming', 'software'];
  return `
  <!-- HERO -->
  <section class="hero">
    <div class="container hero__grid">
      <div class="hero__copy">
        <span class="eyebrow eyebrow--pill hero-in" style="--i:0">${icon('sparkles', 14)} ${esc(tr(h.hero.eyebrow))}</span>
        <h1 class="hero-in" style="--i:1">${esc(tr(h.hero.title))}</h1>
        <p class="hero__text hero-in" style="--i:2">${esc(tr(h.hero.text))}</p>
        <div class="hero__cta hero-in" style="--i:3">
          <a class="btn btn--primary btn--lg" href="${routes.courses}">${esc(tr(h.hero.primary))} ${icon('arrow-right', 20)}</a>
          <a class="btn btn--accent btn--lg" href="${freeUrl()}">${icon('play', 18)} ${esc(tr(h.hero.secondary))}</a>
        </div>
        <ul class="hero__points hero-in" style="--i:4">
          <li>${icon('circle-check', 18)}<span>${esc(t('online'))}</span></li>
          <li>${icon('circle-check', 18)}<span>${esc(tr(h.trust[3].t))}</span></li>
          <li>${icon('circle-check', 18)}<span>${esc(tr(h.trust[4].t))}</span></li>
        </ul>
      </div>
      <div class="hero__visual hero-in" style="--i:2">${heroArt()}</div>
    </div>
  </section>

  <!-- TRUST -->
  <section class="trust" aria-label="${esc(tr({ bn: 'আমাদের বৈশিষ্ট্য', en: 'Highlights' }))}">
    <div class="container"><ul class="trust__list">
      ${h.trust.map((x, i) => `<li class="reveal" style="--d:${i * 70}ms"><span class="trust__icon">${icon(x.i, 22)}</span><div><strong>${esc(tr(x.t))}</strong><small>${esc(tr(x.d))}</small></div></li>`).join('')}
    </ul></div>
  </section>

  <!-- FLAGSHIP: ABACUS + PHONICS -->
  <section class="section section--tint">
    <div class="container">
      ${sectionHead(h.flagship)}
      <div class="flagship-grid">
        ${flagshipCard('abacus', h.flagship.abacusPoints)}
        ${flagshipCard('phonics', h.flagship.phonicsPoints)}
      </div>
    </div>
  </section>

  <!-- FREE CLASS (prominent) -->
  <section class="section section--tight">
    <div class="container">
      <div class="free-band reveal">
        <div class="free-band__copy">
          <span class="eyebrow eyebrow--onDark">${icon('sparkles', 14)} ${esc(tr(h.free.eyebrow))}</span>
          <h2>${esc(tr(h.free.title))}</h2>
          <p>${esc(tr(h.free.text))}</p>
          <div class="free-band__cta">
            <a class="btn btn--accent btn--lg" href="${freeUrl()}">${esc(tr(h.free.cta))} ${icon('arrow-right', 20)}</a>
            <a class="btn btn--light btn--lg" href="${SITE.whatsappNumber ? `https://wa.me/${SITE.whatsappNumber}` : routes.contact}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 20)} ${esc(t('whatsapp_us'))}</a>
          </div>
        </div>
        <ol class="free-band__steps">${h.free.points.map((p, i) => `<li><span>${i + 1}</span>${esc(tr(p))}</li>`).join('')}</ol>
      </div>
    </div>
  </section>

  <!-- FEATURED COURSES -->
  <section class="section" id="courses">
    <div class="container">
      ${sectionHead(h.featured)}
      <div class="grid grid--courses">${order.map((id, i) => courseCard(getCourse(id), { delay: (i % 3) * 80 })).join('')}</div>
      <p class="center mt-lg"><a class="btn btn--outline btn--lg" href="${routes.courses}">${esc(t('all_courses_link'))} ${icon('arrow-right', 18)}</a></p>
    </div>
  </section>

  <!-- EXCLUSIVE STUDENT BENEFITS -->
  <section class="section section--tight">
    <div class="container">${studentBenefits()}</div>
  </section>

  <!-- WHY -->
  <section class="section section--tint">
    <div class="container">
      ${sectionHead(h.why)}
      <div class="grid grid--why">
        ${h.why.items.map((x, i) => `<div class="why-card reveal" style="--d:${(i % 4) * 70}ms"><span class="why-card__icon">${icon(x.i, 24)}</span><h3>${esc(tr(x.t))}</h3><p>${esc(tr(x.d))}</p></div>`).join('')}
      </div>
    </div>
  </section>

  <!-- FOUNDER -->
  <section class="section">
    <div class="container founder-intro">
      <div class="founder-intro__portrait reveal">
        <div class="portrait"><span>MM</span>
          ${SITE.founderPhoto ? `<img src="${url(SITE.founderPhoto)}" alt="${esc(tr({ bn: 'ইঞ্জি. মাহবুব মাহি', en: 'Eng. Mahbub Mahi' }))}" loading="lazy" decoding="async" onerror="this.remove()">` : ''}</div>
      </div>
      <div class="founder-intro__copy reveal">
        <span class="eyebrow">${esc(tr(h.founder.eyebrow))}</span>
        <h2>${esc(tr(h.founder.title))}</h2>
        <p>${esc(tr(h.founder.text))}</p>
        <ul class="badges">${BADGES.map((b) => `<li class="cred"><span class="cred__icon">${icon(b.i, 18)}</span>${esc(tr(b.t))}</li>`).join('')}</ul>
        <a class="btn btn--primary" href="${routes.founder}">${esc(tr(h.founder.cta))} ${icon('arrow-right', 18)}</a>
      </div>
    </div>
  </section>

  <!-- STEPS -->
  <section class="section section--tint">
    <div class="container">
      ${sectionHead(h.steps)}
      <ol class="steps">${h.steps.items.map((s, i) => `<li class="step reveal" style="--d:${i * 90}ms"><span class="step__no">${i + 1}</span><span class="step__icon">${icon(s.i, 26)}</span><h3>${esc(tr(s.t))}</h3><p>${esc(tr(s.d))}</p></li>`).join('')}</ol>
    </div>
  </section>

  <!-- TESTIMONIALS (placeholders) -->
  <section class="section">
    <div class="container">
      ${sectionHead(h.testimonials)}
      <div class="grid grid--3">
        ${[0, 1, 2].map((i) => `<figure class="testimonial reveal" style="--d:${i * 80}ms"><span class="badge badge--muted">${esc(tr(h.testimonials.badge))}</span>${icon('quote', 26)}<blockquote>${esc(tr(h.testimonials.quote))}</blockquote><figcaption>${esc(tr(h.testimonials.who))}</figcaption></figure>`).join('')}
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section section--tint">
    <div class="container container--narrow">
      ${sectionHead({ eyebrow: { bn: 'প্রশ্নোত্তর', en: 'FAQ' }, title: { bn: 'সাধারণ জিজ্ঞাসা', en: 'Frequently asked questions' } })}
      <div class="reveal">${accordion(FAQ_GENERAL)}</div>
    </div>
  </section>

  <!-- FINAL CTA -->
  <section class="section section--tight">
    <div class="container"><div class="cta-final reveal">
      <h2>${esc(tr(h.final.title))}</h2><p>${esc(tr(h.final.text))}</p>
      <div class="cta-final__btns">
        <a class="btn btn--accent btn--lg" href="${routes.courses}">${esc(t('explore_courses'))}</a>
        <a class="btn btn--light btn--lg" href="${routes.contact}">${esc(t('contact_us'))}</a>
      </div>
    </div></div>
  </section>`;
}

export const structuredData = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE.name,
    url: SITE.domain,
    logo: `${SITE.domain}/assets/logo/skilldev-logo.png`,
    founder: { '@type': 'Person', honorificPrefix: 'Eng.', name: SITE.founder },
    telephone: '+8801818120900',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House 44/46, Flat 7B, Road 20C, Sector 04, Uttara Model Town',
      addressLocality: 'Dhaka',
      postalCode: '1230',
      addressCountry: 'BD',
    },
    slogan: 'Your Brain, Our Responsibility to Develop Your Potential.',
  },
];
