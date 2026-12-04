import { esc, qs } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes, freeUrl } from '../core/routes.js';
import { COURSES } from '../core/pricing.js';
import { CATEGORIES } from '../data/categories.js';
import { courseCard } from '../components/course-card.js';
import { pageHero } from '../components/sections.js';

export const meta = () => ({
  title: { bn: 'সব কোর্স', en: 'All Courses' },
  description: {
    bn: 'অ্যাবাকাস, ফনিক্স, ভাষা, ভিসা প্রসেস, এয়ার টিকেটিং, স্কুল প্রোগ্রামিং ও সফটওয়্যার ডেভেলপমেন্ট — SkillDev Academy-এর সব কোর্স।',
    en: 'Abacus, phonics, languages, visa process, air ticketing, school programming and software development — all SkillDev Academy courses.',
  },
});

let filter = 'all';

function grid() {
  const list = filter === 'all' ? COURSES : COURSES.filter((c) => c.cat === filter);
  return `<p class="results-count" aria-live="polite">${list.length} ${esc(t('courses_found'))}</p>
    <div class="grid grid--courses">${list.map((c, i) => courseCard(c, { delay: (i % 3) * 70 })).join('')}</div>`;
}

export function render() {
  const q = qs('cat');
  if (q && (q === 'all' || CATEGORIES.some((c) => c.id === q))) filter = q;
  return `
  ${pageHero({ title: { bn: 'আমাদের কোর্সসমূহ', en: 'Our Courses' }, lead: { bn: 'আপনার লক্ষ্য অনুযায়ী কোর্স বেছে নিন। বর্তমানে সব কোর্স অনলাইনে চালু আছে।', en: 'Pick the course that matches your goal. All courses currently run online.' }, crumbs: [{ label: t('nav_courses') }] })}
  <section class="section section--flush">
    <div class="container">
      <div class="notice notice--info reveal">${icon('info', 20)}<span>${esc(t('mode_note'))}</span></div>
      <div class="chips" role="group" aria-label="${esc(t('categories'))}">
        <button type="button" class="chip-btn" data-filter="all" aria-pressed="${filter === 'all'}">${esc(t('filter_all'))}</button>
        ${CATEGORIES.map((c) => `<button type="button" class="chip-btn" data-filter="${c.id}" aria-pressed="${filter === c.id}">${icon(c.icon, 16)}${esc(tr(c.name))}</button>`).join('')}
      </div>
      <div id="course-grid">${grid()}</div>
      <div class="free-inline reveal">
        <div>${icon('sparkles', 24)}<div><strong>${esc(t('cd_free_title'))}</strong><span>${esc(tr({ bn: 'কোনটি বেছে নেবেন বুঝতে পারছেন না? আগে একটি ফ্রি ক্লাস করে দেখুন।', en: 'Not sure which to choose? Try a free class first.' }))}</span></div></div>
        <a class="btn btn--accent" href="${freeUrl()}">${esc(t('book_free_class'))}</a>
      </div>
    </div>
  </section>`;
}

export function mount(root) {
  root.querySelector('.chips')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    filter = b.dataset.filter;
    root.querySelectorAll('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    root.querySelector('#course-grid').innerHTML = grid();
    root.querySelectorAll('#course-grid .reveal').forEach((el) => el.classList.add('is-visible'));
    const u = new URL(location.href);
    filter === 'all' ? u.searchParams.delete('cat') : u.searchParams.set('cat', filter);
    history.replaceState(null, '', u);
    window.dispatchEvent(new CustomEvent('cartchange')); // refresh button states
  });
}
