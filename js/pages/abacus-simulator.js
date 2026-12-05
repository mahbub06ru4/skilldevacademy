/**
 * Interactive Soroban Abacus Simulator — guided lessons, practice (represent / add / subtract / random mix), free play.
 * All maths lives in core/abacus-engine.js; this file is UI only (SVG board, pointer + keyboard input, panels).
 * Page state lives at module level so a language switch (which re-renders the page) keeps the abacus as it was.
 */
import { SITE } from '../config.js';
import { esc, storage } from '../core/dom.js';
import { icon } from '../core/icons.js';
import { t, tr } from '../core/i18n.js';
import { routes, courseUrl, freeUrl } from '../core/routes.js';
import { SIM } from '../data/abacus-sim.js';
import * as E from '../core/abacus-engine.js';
import * as sound from '../core/abacus-sound.js';
import { pageHero } from '../components/sections.js';

export const meta = () => ({ title: SIM.title, description: SIM.metaDescription });

export const structuredData = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: `${SIM.title.en} — ${SITE.name}`,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    inLanguage: ['bn', 'en'],
    isAccessibleForFree: true,
    url: `${SITE.domain}/pages/abacus-simulator.html`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BDT' },
    provider: { '@type': 'EducationalOrganization', name: SITE.name, url: SITE.domain },
  },
];

/* ------------------------------ geometry (SVG user units) ------------------------------ */
const G = { BW: 40, BH: 26, RW: 56, GAP: 30, FRAME: 10, PADY: 6, BAR: 8, LABELS: 56 };
G.TOP = G.FRAME + G.PADY; // top of the upper bead's travel
G.BAR_Y = G.TOP + G.BH + G.GAP; // reckoning bar
G.LOWER_Y = G.BAR_Y + G.BAR; // top of the lower section
G.H = G.LOWER_Y + 4 * G.BH + G.GAP + G.PADY + G.FRAME; // frame height
const upperY = (on) => G.TOP + (on ? G.GAP : 0); // counted = pushed DOWN to the bar
const lowerY = (k, on) => G.LOWER_Y + (k - 1) * G.BH + (on ? 0 : G.GAP); // counted = pushed UP to the bar
const BEAD = 'M0 13C3 5 10 0 20 0S37 5 40 13C37 21 30 26 20 26S3 21 0 13Z';

/* ------------------------------ page state ------------------------------ */
const KEY = { sound: 'sd_abacus_sound', rods: 'sd_abacus_rods' };
const clampRods = (n) => Math.min(E.MAX_RODS, Math.max(E.MIN_RODS, Math.round(Number(n)) || 7));
const maxDigits = (rods) => Math.min(rods, 6);

const S = {
  mode: 'learn',
  rods: clampRods(storage.get(KEY.rods, 7)),
  state: null,
  sound: storage.get(KEY.sound, false) === true,
  learn: { step: 0, done: {} },
  practice: { type: 'mix', digits: 1, preset: true, q: null, attempts: 0, solved: false, score: 0, total: 0, streak: 0, feedback: null },
  free: { error: false },
};
S.rods = Math.max(S.rods, 4); // the page opens in guided mode, which needs 4 rods
S.state = E.emptyState(S.rods);

const fmt = E.formatNumber;
const T = (v, map = {}) => Object.entries(map).reduce((s, [k, val]) => s.replaceAll(`{${k}}`, String(val)), tr(v));
const lesson = () => E.LESSONS[S.learn.step];
const lessonText = () => SIM.learn.steps[lesson().id];
const fitsOn = (q, rods) => [q.a, q.b, q.answer].every((n) => n == null || n <= E.maxValue(rods));

/* ------------------------------ state transitions ------------------------------ */
function startPosition() {
  if (S.mode === 'learn') return E.stateFromValue(lesson().start, S.rods);
  if (S.mode === 'practice') {
    const q = S.practice.q;
    return q && S.practice.preset && q.type !== 'represent' ? E.stateFromValue(q.a, S.rods) : E.emptyState(S.rods);
  }
  return E.emptyState(S.rods);
}

function newQuestion() {
  const p = S.practice;
  p.q = E.generateQuestion({ type: p.type, digits: p.digits, rods: S.rods });
  p.attempts = 0;
  p.solved = false;
  p.feedback = null;
  S.state = startPosition();
}

function setRods(n) {
  S.rods = Math.max(clampRods(n), S.mode === 'learn' ? 4 : E.MIN_RODS);
  storage.set(KEY.rods, S.rods);
  S.state = E.resizeState(S.state, S.rods);
  S.practice.digits = Math.min(S.practice.digits, maxDigits(S.rods));
  if (S.practice.q && !fitsOn(S.practice.q, S.rods)) newQuestion();
}

function setMode(mode) {
  S.mode = mode;
  if (mode === 'learn') {
    if (S.rods < 4) setRods(4);
    S.state = startPosition();
  } else if (mode === 'practice') {
    if (!S.practice.q) newQuestion();
    else S.state = startPosition();
  }
}

/* ------------------------------ markup: board ------------------------------ */
function rodGroup(c, place) {
  const rod = S.state[place];
  const cx = G.FRAME + 4 + c * G.RW + G.RW / 2;
  const x = cx - G.BW / 2;
  const name = tr(SIM.placeName[place]);
  const bead = (kind, k, y, on, label) =>
    `<g class="bead bead--${kind}${on ? ' is-on' : ''}" data-kind="${kind}" data-k="${k}" data-x="${x}" style="transform:translate(${x}px,${y}px)">
      <rect class="bead__hit" x="-6" y="-2" width="${G.BW + 12}" height="${G.BH + 4}" fill="transparent"><title>${esc(label)}</title></rect>
      <path class="bead__body" d="${BEAD}"/><path class="bead__shine" d="M10 8.5Q20 3.5 30 8.5"/></g>`;
  const onesMark = place % 3 === 0 ? `<circle class="sim-bar__dot" cx="${cx}" cy="${G.BAR_Y + G.BAR / 2}" r="2.4"/>` : '';
  return `
  <g class="rod-group" data-place="${place}" tabindex="0" role="slider" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="9"
     aria-valuenow="${E.digitOf(rod)}" aria-label="${esc(`${tr(SIM.ui.rodLabel)} ${c + 1} — ${name} (${SIM.placeShort[place]})`)}">
    <rect class="rod-focus" x="${cx - G.RW / 2 + 2}" y="${G.FRAME}" width="${G.RW - 4}" height="${G.H - 2 * G.FRAME}" rx="9"/>
    <rect class="sim-rod" x="${cx - 2}" y="${G.FRAME}" width="4" height="${G.H - 2 * G.FRAME}" rx="2"/>
    ${bead('upper', 0, upperY(rod.upper === 1), rod.upper === 1, tr(SIM.ui.upperBead))}
    ${[1, 2, 3, 4].map((k) => bead('lower', k, lowerY(k, k <= rod.lower), k <= rod.lower, tr(SIM.ui.lowerBead))).join('')}
  </g>
  ${onesMark}
  <text class="sim-digit" data-place="${place}" x="${cx}" y="${G.H + 27}" text-anchor="middle">${E.digitOf(rod)}</text>
  <text class="sim-place${place === 0 ? ' is-ones' : ''}" x="${cx}" y="${G.H + 47}" text-anchor="middle"><title>${esc(name)}</title>${SIM.placeShort[place]}</text>`;
}

function stageHtml() {
  const W = S.rods * G.RW + 2 * G.FRAME + 8;
  const rods = Array.from({ length: S.rods }, (_, c) => rodGroup(c, S.rods - 1 - c)).join('');
  return `
  <div class="sim-readout">
    <span class="sim-readout__label">${esc(tr(SIM.ui.value))}</span>
    <output class="sim-readout__value" id="sim-value" dir="ltr" aria-live="polite">${fmt(E.valueOf(S.state))}</output>
  </div>
  <div class="sim-scroll">
    <svg class="sim-svg" viewBox="0 0 ${W} ${G.H + G.LABELS}" style="min-width:${S.rods * 40 + 24}px" role="group" aria-label="${esc(tr(SIM.ui.boardLabel))}">
      <rect class="sim-frame" x="${G.FRAME / 2}" y="${G.FRAME / 2}" width="${W - G.FRAME}" height="${G.H - G.FRAME}" rx="14"/>
      <rect class="sim-bar" x="${G.FRAME}" y="${G.BAR_Y}" width="${W - 2 * G.FRAME}" height="${G.BAR}"/>
      ${rods}
    </svg>
  </div>
  <p class="sim-hint">${icon('info', 14)} ${esc(tr(SIM.ui.moveHint))}</p>
  <p class="sim-places"><strong>${esc(tr(SIM.ui.placeNamesTitle))}:</strong> ${SIM.placeName
    .slice(0, Math.min(S.rods, 4))
    .map((n, i) => `<span><b dir="ltr">${SIM.placeShort[i]}</b> ${esc(tr(n))}</span>`)
    .join('')}</p>`;
}

function toolbarHtml() {
  const rodsMin = S.mode === 'learn' ? 4 : E.MIN_RODS;
  return `
  <div class="sim-toolbar">
    <label class="sim-toolbar__field"><span>${esc(tr(SIM.ui.rods))}</span>
      <select class="select select--sm" id="sim-rods">${Array.from({ length: E.MAX_RODS - E.MIN_RODS + 1 }, (_, i) => E.MIN_RODS + i)
        .map((n) => `<option value="${n}" ${n === S.rods ? 'selected' : ''} ${n < rodsMin ? 'disabled' : ''}>${n}</option>`)
        .join('')}</select></label>
    <button type="button" class="sim-switch" role="switch" aria-checked="${S.sound}" data-act="sound"><i aria-hidden="true"></i><span>${esc(tr(S.sound ? SIM.ui.soundOn : SIM.ui.soundOff))}</span></button>
    <button type="button" class="btn btn--outline btn--sm" data-act="reset">${esc(tr(SIM.ui.reset))}</button>
  </div>`;
}

/* ------------------------------ markup: panels ------------------------------ */
function learnStatus() {
  const L = lesson();
  const value = E.valueOf(S.state);
  const reached = L.target !== null && value === L.target;
  if (reached) S.learn.done[S.learn.step] = true;
  const last = S.learn.step === E.LESSONS.length - 1;
  let cls = 'info';
  let text = '';
  if (L.target === null) text = '';
  else if (reached) {
    cls = 'ok';
    text = tr(SIM.learn.reached) + (last ? ` ${tr(SIM.learn.finished)}` : '');
  } else if (value !== L.start) text = T(SIM.learn.notYet, { v: fmt(value) });
  return { cls, text, ok: L.target === null || S.learn.done[S.learn.step] === true };
}

function learnHtml() {
  const L = lesson();
  const txt = lessonText();
  const total = E.LESSONS.length;
  const st = learnStatus();
  const last = S.learn.step === total - 1;
  return `
  <div class="sim-panel__top"><span class="badge badge--accent">${esc(T(SIM.learn.stepOf, { n: S.learn.step + 1, total }))}</span></div>
  <h2 class="sim-panel__title">${esc(tr(txt.t))}</h2>
  <p>${esc(tr(txt.d))}</p>
  ${L.target !== null ? `<div class="sim-goal">${icon('target', 20)}<span>${esc(tr(SIM.learn.goal))}</span><strong dir="ltr">${esc(T(SIM.learn.show, { n: fmt(L.target) }))}</strong></div>` : ''}
  <div class="sim-feedback sim-feedback--${st.cls}" id="learn-status" role="status" aria-live="polite">${esc(st.text)}</div>
  <div class="sim-actions">
    <button type="button" class="btn btn--outline" data-act="learn-prev" ${S.learn.step === 0 ? 'disabled' : ''}>${esc(tr(SIM.learn.prev))}</button>
    ${last
      ? `<button type="button" class="btn btn--accent" data-act="learn-restart">${esc(tr(SIM.learn.restart))}</button>`
      : `<button type="button" class="btn btn--primary" data-act="learn-next" id="learn-next" ${st.ok ? '' : 'disabled'}>${esc(tr(SIM.learn.next))} ${icon('arrow-right', 18)}</button>`}
  </div>
  <ol class="sim-dots" aria-hidden="true">${E.LESSONS.map((_, i) => `<li class="${i === S.learn.step ? 'is-now' : S.learn.done[i] ? 'is-done' : ''}"></li>`).join('')}</ol>`;
}

function questionHtml() {
  const p = S.practice;
  const q = p.q;
  if (!q) return `<p class="muted-note">${esc(tr(SIM.practice.empty))}</p>`;
  const label = q.type === 'represent' ? SIM.practice.show : SIM.practice.addHelp;
  const big = q.type === 'represent' ? fmt(q.a) : `${fmt(q.a)} ${q.type === 'add' ? '+' : '−'} ${fmt(q.b)} = ?`;
  return `<div class="sim-q"><p class="sim-q__label">${esc(tr(label))}</p><p class="sim-q__big" dir="ltr">${big}</p></div>`;
}

function feedbackHtml() {
  const f = S.practice.feedback;
  if (!f) return `<div class="sim-feedback sim-feedback--info" id="practice-feedback" role="status" aria-live="polite"></div>`;
  return `<div class="sim-feedback sim-feedback--${f.kind}" id="practice-feedback" role="status" aria-live="polite">${esc(f.text)}</div>`;
}

function practiceHtml() {
  const p = S.practice;
  const typeOpts = Object.keys(SIM.practice.types)
    .map((k) => `<option value="${k}" ${k === p.type ? 'selected' : ''}>${esc(tr(SIM.practice.types[k]))}</option>`)
    .join('');
  const digitOpts = Array.from({ length: maxDigits(S.rods) }, (_, i) => i + 1)
    .map((n) => `<option value="${n}" ${n === p.digits ? 'selected' : ''}>${esc(T(SIM.practice.digitOption, { n }))}</option>`)
    .join('');
  const solved = p.solved;
  return `
  <div class="sim-controls">
    <label><span>${esc(tr(SIM.practice.type))}</span><select class="select select--sm" data-field="type">${typeOpts}</select></label>
    <label><span>${esc(tr(SIM.practice.digits))}</span><select class="select select--sm" data-field="digits">${digitOpts}</select></label>
  </div>
  <label class="sim-check"><input type="checkbox" data-field="preset" ${p.preset ? 'checked' : ''}> <span>${esc(tr(SIM.practice.preset))}</span></label>
  ${questionHtml()}
  ${feedbackHtml()}
  <div class="sim-actions">
    ${solved
      ? `<button type="button" class="btn btn--primary" data-act="p-new">${esc(tr(SIM.practice.next))} ${icon('arrow-right', 18)}</button>`
      : `<button type="button" class="btn btn--primary" data-act="p-check" ${p.q ? '' : 'disabled'}>${icon('circle-check', 18)} ${esc(tr(SIM.practice.check))}</button>
         <button type="button" class="btn btn--outline" data-act="p-new">${esc(tr(SIM.practice.newQuestion))}</button>
         <button type="button" class="btn btn--ghost" data-act="p-reveal" ${p.q ? '' : 'disabled'}>${esc(tr(SIM.practice.showAnswer))}</button>`}
  </div>
  <div class="sim-score" aria-label="${esc(tr(SIM.practice.score))}">
    <div><small>${esc(tr(SIM.practice.score))}</small><strong id="sim-score" dir="ltr">${esc(T(SIM.practice.scoreOf, { c: p.score, t: p.total }))}</strong></div>
    <div><small>${esc(tr(SIM.practice.streak))}</small><strong id="sim-streak" dir="ltr">${p.streak}</strong></div>
    <button type="button" class="btn btn--ghost btn--sm" data-act="p-resetscore">${esc(tr(SIM.practice.resetScore))}</button>
  </div>
  <p class="muted-note">${icon('info', 14)} ${esc(tr(SIM.practice.scoreNote))}</p>`;
}

function freeHtml() {
  return `
  <h2 class="sim-panel__title">${esc(tr(SIM.free.title))}</h2>
  <p>${esc(tr(SIM.free.text))}</p>
  <form class="sim-free" data-free novalidate>
    <label class="field__label" for="sim-free-input">${esc(tr(SIM.free.label))}</label>
    <div class="sim-free__row">
      <input class="input" id="sim-free-input" name="n" inputmode="numeric" autocomplete="off" placeholder="0 – ${fmt(E.maxValue(S.rods))}" dir="ltr">
      <button type="submit" class="btn btn--primary">${esc(tr(SIM.free.button))}</button>
    </div>
    <p class="sim-feedback sim-feedback--bad" id="free-error" role="alert" ${S.free.error ? '' : 'hidden'}>${esc(T(SIM.free.invalid, { max: fmt(E.maxValue(S.rods)) }))}</p>
  </form>`;
}

const panelHtml = () => (S.mode === 'learn' ? learnHtml() : S.mode === 'practice' ? practiceHtml() : freeHtml());

/* ------------------------------ render ------------------------------ */
export function render() {
  const how = SIM.how;
  return `
  ${pageHero({ title: SIM.title, lead: SIM.lead, crumbs: [{ label: t('nav_courses'), href: routes.courses }, { label: tr(SIM.title) }] })}
  <section class="section section--flush">
    <div class="container">
      <div class="sim-tabs" role="tablist" aria-label="${esc(tr(SIM.tablist))}">
        ${['learn', 'practice', 'free']
          .map((m) => `<button type="button" class="sim-tab" role="tab" id="tab-${m}" data-tab="${m}" aria-selected="${S.mode === m}" aria-controls="sim-panel" tabindex="${S.mode === m ? 0 : -1}">${esc(tr(SIM.tabs[m]))}</button>`)
          .join('')}
      </div>
      <div class="sim">
        <div class="sim-board" id="sim-board-card">
          <div id="sim-toolbar">${toolbarHtml()}</div>
          <div id="sim-stage">${stageHtml()}</div>
        </div>
        <section class="sim-panel" id="sim-panel" role="tabpanel" aria-labelledby="tab-${S.mode}">${panelHtml()}</section>
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="container">
      <div class="section-head section-head--center reveal"><h2>${esc(tr(how.title))}</h2></div>
      <div class="sim-how">${how.items
        .map((x, i) => `<div class="why-card reveal" style="--d:${i * 70}ms"><span class="why-card__icon">${icon(x.i, 24)}</span><h3>${esc(tr(x.t))}</h3><p>${esc(tr(x.d))}</p></div>`)
        .join('')}</div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="container sim-cta">
      <div class="free-inline reveal">
        <div>${icon('sparkles', 28)}<div><strong>${esc(tr(SIM.cta.title))}</strong><span>${esc(tr(SIM.cta.text))}</span></div></div>
        <div class="sim-cta__btns"><a class="btn btn--outline" href="${courseUrl('abacus')}">${esc(tr(SIM.cta.course))}</a>
        <a class="btn btn--accent" href="${freeUrl('abacus')}">${esc(t('book_free_class'))}</a></div>
      </div>
    </div>
  </section>`;
}

/* ------------------------------ interaction ------------------------------ */
export function mount(root) {
  const $ = (s) => root.querySelector(s);
  const stage = $('#sim-stage');
  const toolbar = $('#sim-toolbar');
  const panel = $('#sim-panel');
  const card = $('#sim-board-card');

  const beep = (name) => S.sound && sound[name]();

  /** Move beads/digits to match S.state without rebuilding the SVG (keeps CSS transitions smooth). */
  function refreshBoard() {
    const svg = stage.querySelector('.sim-svg');
    if (!svg) return;
    S.state.forEach((rod, place) => {
      const grp = svg.querySelector(`.rod-group[data-place="${place}"]`);
      if (!grp) return;
      const put = (el, y, on) => {
        el.style.transform = `translate(${el.dataset.x}px,${y}px)`;
        el.classList.toggle('is-on', on);
      };
      put(grp.querySelector('.bead--upper'), upperY(rod.upper === 1), rod.upper === 1);
      grp.querySelectorAll('.bead--lower').forEach((b) => {
        const k = Number(b.dataset.k);
        put(b, lowerY(k, k <= rod.lower), k <= rod.lower);
      });
      grp.setAttribute('aria-valuenow', E.digitOf(rod));
      svg.querySelector(`.sim-digit[data-place="${place}"]`).textContent = E.digitOf(rod);
    });
    $('#sim-value').textContent = fmt(E.valueOf(S.state));
  }

  const drawStage = () => (stage.innerHTML = stageHtml());
  const drawToolbar = () => (toolbar.innerHTML = toolbarHtml());
  function drawPanel(focusSel) {
    panel.innerHTML = panelHtml();
    panel.setAttribute('aria-labelledby', `tab-${S.mode}`);
    if (focusSel) panel.querySelector(focusSel)?.focus({ preventScroll: true });
  }
  function drawTabs() {
    root.querySelectorAll('[data-tab]').forEach((b) => {
      const on = b.dataset.tab === S.mode;
      b.setAttribute('aria-selected', on);
      b.tabIndex = on ? 0 : -1;
    });
  }

  /** called after every bead movement */
  function onBoardChange() {
    refreshBoard();
    if (S.mode === 'learn') {
      const st = learnStatus();
      const el = $('#learn-status');
      if (el) {
        el.className = `sim-feedback sim-feedback--${st.cls}`;
        el.textContent = st.text;
      }
      const next = $('#learn-next');
      if (next) next.disabled = !st.ok;
      panel.querySelectorAll('.sim-dots li').forEach((li, i) => (li.className = i === S.learn.step ? 'is-now' : S.learn.done[i] ? 'is-done' : ''));
    }
  }

  function apply(next) {
    if (next === S.state) return;
    S.state = next;
    beep('click');
    onBoardChange();
  }

  /* ---- beads: drag (mouse / touch / pen) and tap ---- */
  let drag = null;
  const act = (bead, how) => {
    const place = Number(bead.closest('.rod-group').dataset.place);
    const k = Number(bead.dataset.k);
    if (bead.dataset.kind === 'upper') apply(how === 'tap' ? E.tapUpper(S.state, place) : E.moveUpper(S.state, place, how === 'down'));
    else apply(how === 'tap' ? E.tapLower(S.state, place, k) : E.moveLower(S.state, place, k, how === 'up'));
  };

  stage.addEventListener('pointerdown', (e) => {
    const bead = e.target.closest('.bead');
    if (!bead || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const svg = stage.querySelector('.sim-svg');
    const vb = Number(svg.getAttribute('viewBox')?.split(' ')[2]) || 1;
    const scale = (svg.getBoundingClientRect().width || vb) / vb;
    try {
      bead.setPointerCapture?.(e.pointerId); // keeps the gesture alive when the finger/mouse leaves the bead
    } catch {
      /* unknown pointer id (e.g. synthetic events) — dragging still works without capture */
    }
    drag = { bead, id: e.pointerId, y0: e.clientY, acted: false, thr: Math.max(4, Math.min(G.GAP * scale * 0.35, 14)) };
    bead.classList.add('is-grab');
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id || drag.acted) return;
    const dy = e.clientY - drag.y0;
    if (Math.abs(dy) >= drag.thr) {
      drag.acted = true;
      act(drag.bead, dy < 0 ? 'up' : 'down');
    }
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag.bead.classList.remove('is-grab');
    if (!drag.acted && e.type === 'pointerup') act(drag.bead, 'tap');
    drag = null;
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  /* ---- keyboard: focus a rod, ↑/→ more, ↓/← less, Home/End ---- */
  stage.addEventListener('keydown', (e) => {
    const grp = e.target.closest?.('.rod-group');
    if (!grp) return;
    const place = Number(grp.dataset.place);
    const d = E.digitOf(S.state[place]);
    const to = { ArrowUp: d + 1, ArrowRight: d + 1, ArrowDown: d - 1, ArrowLeft: d - 1, Home: 0, End: 9, PageUp: d + 5, PageDown: d - 5 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    apply(E.setDigit(S.state, place, to));
  });

  /* ---- toolbar ---- */
  toolbar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'sound') {
      S.sound = !S.sound;
      storage.set(KEY.sound, S.sound);
      drawToolbar();
      toolbar.querySelector('[data-act="sound"]').focus({ preventScroll: true });
      beep('click');
    } else if (b.dataset.act === 'reset') {
      S.state = startPosition();
      if (S.mode === 'practice' && S.practice.q && !S.practice.solved) S.practice.feedback = null;
      onBoardChange();
      if (S.mode === 'practice') drawPanel();
    }
  });
  toolbar.addEventListener('change', (e) => {
    if (e.target.id !== 'sim-rods') return;
    setRods(Number(e.target.value));
    drawStage();
    drawToolbar();
    toolbar.querySelector('#sim-rods').focus({ preventScroll: true });
    if (S.mode === 'learn') onBoardChange();
    else drawPanel();
  });

  /* ---- tabs ---- */
  root.querySelector('.sim-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b || b.dataset.tab === S.mode) return;
    setMode(b.dataset.tab);
    drawTabs();
    drawToolbar();
    drawStage();
    drawPanel();
  });
  root.querySelector('.sim-tabs').addEventListener('keydown', (e) => {
    const order = ['learn', 'practice', 'free'];
    const i = order.indexOf(S.mode);
    const j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: order.length - 1 }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    const target = order[(j + order.length) % order.length];
    setMode(target);
    drawTabs();
    drawToolbar();
    drawStage();
    drawPanel();
    root.querySelector(`[data-tab="${target}"]`).focus();
  });

  /* ---- panels ---- */
  const goStep = (n) => {
    S.learn.step = Math.max(0, Math.min(E.LESSONS.length - 1, n));
    S.state = startPosition();
    drawStage();
    drawPanel();
  };
  const shiftScore = (p, correctFirstTry) => {
    if (p.attempts === 0) p.total += 1; // the question becomes "attempted" at its first check
    p.attempts += 1;
    if (correctFirstTry) {
      p.score += 1;
      p.streak += 1;
    } else p.streak = 0;
  };

  panel.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const p = S.practice;
    switch (b.dataset.act) {
      case 'learn-next':
        goStep(S.learn.step + 1);
        panel.querySelector('#learn-next, [data-act="learn-restart"]')?.focus({ preventScroll: true });
        break;
      case 'learn-prev':
        goStep(S.learn.step - 1);
        panel.querySelector('[data-act="learn-next"]')?.focus({ preventScroll: true });
        break;
      case 'learn-restart':
        S.learn = { step: 0, done: {} };
        goStep(0);
        break;
      case 'p-new':
        newQuestion();
        drawStage();
        drawPanel('[data-act="p-check"]');
        break;
      case 'p-check': {
        if (!p.q || p.solved) break;
        const r = E.checkAnswer(S.state, p.q.answer);
        const first = p.attempts === 0;
        if (r.correct) {
          shiftScore(p, first);
          p.solved = true;
          p.feedback = { kind: 'ok', text: tr(first ? SIM.practice.correct : SIM.practice.correctRetry) };
          beep('good');
        } else {
          if (first) shiftScore(p, false);
          else p.attempts += 1;
          p.streak = 0;
          p.feedback = { kind: 'bad', text: T(SIM.practice.wrong, { v: fmt(r.value) }) };
          beep('bad');
        }
        drawPanel(p.solved ? '[data-act="p-new"]' : '[data-act="p-check"]');
        break;
      }
      case 'p-reveal':
        if (!p.q || p.solved) break;
        if (p.attempts === 0) shiftScore(p, false);
        p.solved = true;
        p.feedback = { kind: 'info', text: T(SIM.practice.revealed, { a: fmt(p.q.answer) }) };
        S.state = E.stateFromValue(p.q.answer, S.rods);
        onBoardChange();
        drawPanel('[data-act="p-new"]');
        break;
      case 'p-resetscore':
        Object.assign(p, { score: 0, total: 0, streak: 0 });
        drawPanel();
        break;
      default:
    }
  });

  panel.addEventListener('change', (e) => {
    const f = e.target.dataset.field;
    if (!f) return;
    const p = S.practice;
    if (f === 'type') p.type = e.target.value;
    if (f === 'digits') p.digits = Number(e.target.value);
    if (f === 'preset') {
      p.preset = e.target.checked;
      S.state = startPosition();
      onBoardChange();
      return;
    }
    newQuestion();
    drawStage();
    drawPanel();
    panel.querySelector(`[data-field="${f}"]`)?.focus({ preventScroll: true });
  });

  panel.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-free]')) return;
    e.preventDefault();
    const raw = String(new FormData(e.target).get('n') ?? '').replace(/[,\s]/g, '');
    const n = Number(raw);
    const ok = /^\d+$/.test(raw) && Number.isSafeInteger(n) && n <= E.maxValue(S.rods);
    S.free.error = !ok;
    $('#free-error').hidden = ok;
    if (!ok) return;
    S.state = E.stateFromValue(n, S.rods);
    beep('click');
    refreshBoard();
  });

  // quiet the card's text selection while dragging
  card.addEventListener('dragstart', (e) => e.preventDefault());
}
