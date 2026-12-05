// Abacus Simulator: exhaustive engine checks + UI interaction tests (mouse, touch, keyboard) in jsdom.
import assert from 'node:assert/strict';
import { setupDom, sleep } from './env.mjs';
import * as E from '../js/core/abacus-engine.js';

let n = 0;
let failed = 0;
const test = async (name, fn) => {
  try {
    await fn();
    n++;
    console.log(' ok  ' + name);
  } catch (e) {
    failed++;
    console.log('FAIL ' + name + '\n      ' + (e.stack ?? e.message).split('\n').slice(0, 4).join('\n      '));
  }
};

/* deterministic RNG (mulberry32) */
const rngFrom = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* =============================== ENGINE =============================== */
await test('exactly 10 legal rod positions, mapping to digits 0-9 one-to-one', () => {
  const seen = new Set();
  for (const upper of [0, 1]) for (let lower = 0; lower <= 4; lower++) seen.add(E.digitOf({ upper, lower }));
  assert.deepEqual([...seen].sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (let d = 0; d <= 9; d++) assert.equal(E.digitOf(E.rodFromDigit(d)), d);
  assert.throws(() => E.rodFromDigit(10));
  assert.throws(() => E.rodFromDigit(-1));
});

await test('value <-> beads round trip for every number 0..99,999 on 5 rods', () => {
  for (let v = 0; v <= 99999; v++) {
    const s = E.stateFromValue(v, 5);
    assert.ok(E.isValidState(s));
    assert.equal(E.valueOf(s), v);
  }
});

await test('large values on 13 rods are exact', () => {
  for (const v of [0, 1, 9, 10, 99, 100, 1508, 1234567890123, 9999999999999]) assert.equal(E.valueOf(E.stateFromValue(v, 13)), v);
  assert.throws(() => E.stateFromValue(10 ** 13, 13));
  assert.throws(() => E.stateFromValue(-1, 5));
  assert.throws(() => E.stateFromValue(1.5, 5));
});

await test('digit reading order is most-significant first', () => {
  assert.deepEqual(E.digitsOf(E.stateFromValue(4573, 5)), [0, 4, 5, 7, 3]);
});

await test('classic positions: 1-4 lower, 5 upper, 6-9 upper + lower, 10 carries', () => {
  assert.deepEqual(E.rodFromDigit(3), { upper: 0, lower: 3 });
  assert.deepEqual(E.rodFromDigit(5), { upper: 1, lower: 0 });
  assert.deepEqual(E.rodFromDigit(8), { upper: 1, lower: 3 });
  assert.deepEqual(E.rodFromDigit(9), { upper: 1, lower: 4 });
  const ten = E.stateFromValue(10, 3);
  assert.deepEqual(ten[0], { upper: 0, lower: 0 });
  assert.deepEqual(ten[1], { upper: 0, lower: 1 });
});

await test('lower bead movement: stacked beads travel together (all cases)', () => {
  for (let lower = 0; lower <= 4; lower++) {
    for (let k = 1; k <= 4; k++) {
      const s = [{ upper: 0, lower }];
      assert.equal(E.moveLower(s, 0, k, true)[0].lower, Math.max(lower, k), `push k=${k} from ${lower}`);
      assert.equal(E.moveLower(s, 0, k, false)[0].lower, Math.min(lower, k - 1), `pull k=${k} from ${lower}`);
      assert.equal(E.tapLower(s, 0, k)[0].lower, lower < k ? k : k - 1, `tap k=${k} from ${lower}`);
    }
  }
  assert.throws(() => E.moveLower([{ upper: 0, lower: 0 }], 0, 5, true));
});

await test('upper bead: tap toggles, moves are idempotent, other rods untouched', () => {
  let s = E.emptyState(3);
  s = E.tapUpper(s, 1);
  assert.equal(E.valueOf(s), 50);
  assert.equal(E.moveUpper(s, 1, true), s, 'no-op returns same state');
  s = E.tapUpper(s, 1);
  assert.equal(E.valueOf(s), 0);
  const before = E.emptyState(3);
  const after = E.tapLower(before, 2, 4);
  assert.equal(E.valueOf(after), 400);
  assert.notEqual(after, before);
  assert.equal(E.valueOf(before), 0, 'original state is never mutated');
});

await test('fuzz: 50,000 random bead moves always stay legal and the value matches the digits', () => {
  const rng = rngFrom(42);
  let s = E.emptyState(7);
  for (let i = 0; i < 50000; i++) {
    const place = Math.floor(rng() * 7);
    const r = rng();
    if (r < 0.2) s = E.tapUpper(s, place);
    else if (r < 0.4) s = E.moveUpper(s, place, rng() < 0.5);
    else if (r < 0.7) s = E.tapLower(s, place, 1 + Math.floor(rng() * 4));
    else if (r < 0.95) s = E.moveLower(s, place, 1 + Math.floor(rng() * 4), rng() < 0.5);
    else s = E.setDigit(s, place, Math.floor(rng() * 10));
    assert.ok(E.isValidState(s));
    const digits = E.digitsOf(s);
    assert.ok(digits.every((d) => d >= 0 && d <= 9));
    assert.equal(E.valueOf(s), Number(digits.join('')));
  }
});

await test('setDigit shows every digit on every rod', () => {
  for (let p = 0; p < 4; p++) for (let d = 0; d <= 9; d++) assert.equal(E.digitOf(E.setDigit(E.emptyState(4), p, d)[p]), d);
  assert.equal(E.digitOf(E.setDigit(E.emptyState(2), 0, 99)[0]), 9, 'clamped');
  assert.equal(E.digitOf(E.setDigit(E.emptyState(2), 0, -4)[0]), 0, 'clamped');
});

await test('resize keeps the low-order rods', () => {
  const s = E.stateFromValue(4573, 5);
  assert.equal(E.valueOf(E.resizeState(s, 3)), 573);
  assert.equal(E.valueOf(E.resizeState(s, 9)), 4573);
  assert.equal(E.resizeState(s, 9).length, 9);
});

await test('addition & subtraction on the abacus equal real arithmetic (10,000 random pairs)', () => {
  const rng = rngFrom(7);
  for (let i = 0; i < 10000; i++) {
    const a = Math.floor(rng() * 5000);
    const b = Math.floor(rng() * 5000);
    // learner starts from `a`, then re-sets the result digit by digit
    let s = E.stateFromValue(a, 6);
    const target = a + b;
    for (let p = 0; p < 6; p++) s = E.setDigit(s, p, Math.floor(target / 10 ** p) % 10);
    assert.equal(E.valueOf(s), a + b);
    if (a >= b) {
      let d = E.stateFromValue(a, 6);
      for (let p = 0; p < 6; p++) d = E.setDigit(d, p, Math.floor((a - b) / 10 ** p) % 10);
      assert.equal(E.valueOf(d), a - b);
    }
  }
});

await test('question generator: correct answers, in range, never negative, right digit count', () => {
  const rng = rngFrom(99);
  for (let rods = 3; rods <= 13; rods++) {
    for (let digits = 1; digits <= Math.min(rods, 6); digits++) {
      for (const type of ['represent', 'add', 'sub', 'mix']) {
        for (let i = 0; i < 120; i++) {
          const q = E.generateQuestion({ type, digits, rods }, rng);
          const [lo, hi] = E.digitRange(digits);
          assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= E.maxValue(rods), `${type} d${digits} r${rods}: answer ${q.answer}`);
          if (q.type === 'represent') {
            assert.equal(q.answer, q.a);
            assert.ok(q.a >= lo && q.a <= hi);
          } else {
            assert.ok(q.a >= lo && q.a <= hi && q.b >= lo && q.b <= hi, `operands ${q.a}, ${q.b} digits=${digits}`);
            assert.equal(q.answer, q.type === 'add' ? q.a + q.b : q.a - q.b);
            if (q.type === 'sub') assert.ok(q.a > q.b, 'subtraction stays positive');
          }
          if (type !== 'mix') assert.equal(q.type, type);
        }
      }
    }
  }
});

await test('generator reaches every question type in mix mode', () => {
  const rng = rngFrom(5);
  const kinds = new Set();
  for (let i = 0; i < 200; i++) kinds.add(E.generateQuestion({ type: 'mix', digits: 2, rods: 7 }, rng).type);
  assert.deepEqual([...kinds].sort(), ['add', 'represent', 'sub']);
});

await test('checkAnswer compares the abacus with the answer', () => {
  const s = E.stateFromValue(37, 5);
  assert.deepEqual(E.checkAnswer(s, 37), { correct: true, value: 37 });
  assert.deepEqual(E.checkAnswer(s, 38), { correct: false, value: 37 });
});

await test('guided lessons: starts/targets fit on 4 rods and the arithmetic lessons are right', () => {
  for (const l of E.LESSONS) {
    E.stateFromValue(l.start, 4);
    if (l.target !== null) E.stateFromValue(l.target, 4);
  }
  const by = Object.fromEntries(E.LESSONS.map((l) => [l.id, l]));
  assert.equal(by.add.start + 14, by.add.target);
  assert.equal(by.sub.start - 21, by.sub.target);
  assert.equal(by.ten.start + 1, by.ten.target);
  assert.equal(by.combine.target, 5 + 3);
});

/* =============================== UI (jsdom) =============================== */
const { w, document } = setupDom('pages/abacus-simulator.html', '', 'en');
const errors = [];
console.error = (...a) => errors.push(a.map(String).join(' '));
await import('../js/main.js');
await sleep(300);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const value = () => Number($('#sim-value').textContent.replace(/,/g, ''));
const digitsText = () => $$('.sim-digit').map((e) => e.textContent).join('');

function fire(el, type, init = {}) {
  const Ctor = w.PointerEvent ?? w.MouseEvent;
  const ev = new Ctor(type, { bubbles: true, cancelable: true, clientX: 0, clientY: init.clientY ?? 0, button: 0 });
  Object.defineProperty(ev, 'pointerId', { value: init.pointerId ?? 1 });
  Object.defineProperty(ev, 'pointerType', { value: init.pointerType ?? 'mouse' });
  el.dispatchEvent(ev);
}
const bead = (place, kind, k = 0) => $(`.rod-group[data-place="${place}"] .bead--${kind}${kind === 'lower' ? `[data-k="${k}"]` : ''}`);
const tap = (el, pointerType = 'mouse') => {
  fire(el, 'pointerdown', { clientY: 100, pointerType });
  fire(el, 'pointerup', { clientY: 100, pointerType });
};
const drag = (el, dy, pointerType = 'mouse') => {
  fire(el, 'pointerdown', { clientY: 200, pointerType });
  fire(el, 'pointermove', { clientY: 200 + dy / 2, pointerType });
  fire(el, 'pointermove', { clientY: 200 + dy, pointerType });
  fire(el, 'pointerup', { clientY: 200 + dy, pointerType });
};
const key = (place, k) => $(`.rod-group[data-place="${place}"]`).dispatchEvent(new w.KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
const click = (el) => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, cancelable: true }));
const clickAct = (act) => click($(`[data-act="${act}"]`));
const tab = (name) => click($(`[data-tab="${name}"]`));
/** put an exact number on the abacus through the keyboard path */
function setValue(v) {
  const rods = $$('.rod-group').length;
  for (let p = 0; p < rods; p++) {
    key(p, 'Home');
  }
  for (let p = 0; p < rods; p++) {
    const d = Math.floor(v / 10 ** p) % 10;
    for (let i = 0; i < d; i++) key(p, 'ArrowUp');
  }
  assert.equal(value(), v);
}
const select = (sel, val) => {
  const el = $(sel);
  el.value = String(val);
  el.dispatchEvent(new w.Event('change', { bubbles: true }));
};

await test('page renders: heading, 3 tabs, 7 rods × 5 beads, value 0', () => {
  assert.equal($('h1').textContent.trim(), 'Abacus Simulator');
  assert.equal($$('[role="tab"]').length, 3);
  assert.equal($$('.rod-group').length, 7);
  assert.equal($$('.bead').length, 35);
  assert.equal($$('.bead--upper').length, 7);
  assert.equal($$('.bead--lower').length, 28);
  assert.equal(value(), 0);
  assert.equal($('.sim-svg').getAttribute('role'), 'group');
  assert.equal($('.rod-group').getAttribute('role'), 'slider');
});

await test('mouse tap: lower bead 3 on the ones rod → 3 (beads 1-3 move together)', () => {
  tap(bead(0, 'lower', 3));
  assert.equal(value(), 3);
  assert.deepEqual([1, 2, 3, 4].map((k) => bead(0, 'lower', k).classList.contains('is-on')), [true, true, true, false]);
  tap(bead(0, 'lower', 2)); // pulls beads 2 and 3 away
  assert.equal(value(), 1);
});

await test('mouse tap: upper bead toggles 5', () => {
  tap(bead(0, 'upper'));
  assert.equal(value(), 6);
  tap(bead(0, 'upper'));
  assert.equal(value(), 1);
});

await test('mouse drag up/down moves lower beads; wrong-direction drag does nothing', () => {
  setValue(0);
  drag(bead(1, 'lower', 2), -40); // up → tens digit 2
  assert.equal(value(), 20);
  drag(bead(1, 'lower', 4), +40); // down on an inactive bead → no change
  assert.equal(value(), 20);
  drag(bead(1, 'lower', 4), -40); // up → 4 beads
  assert.equal(value(), 40);
  drag(bead(1, 'lower', 3), +40); // down on bead 3 → beads 3,4 away
  assert.equal(value(), 20);
  drag(bead(1, 'lower', 1), -40); // already counted → no-op
  assert.equal(value(), 20);
});

await test('mouse drag the upper bead down (5) and up (0)', () => {
  setValue(0);
  drag(bead(2, 'upper'), +40);
  assert.equal(value(), 500);
  drag(bead(2, 'upper'), -40);
  assert.equal(value(), 0);
  drag(bead(2, 'upper'), -40);
  assert.equal(value(), 0, 'already away from the bar');
});

await test('touch input behaves like the mouse (tap and drag)', () => {
  setValue(0);
  tap(bead(3, 'lower', 1), 'touch');
  assert.equal(value(), 1000);
  drag(bead(0, 'upper'), +40, 'touch');
  assert.equal(value(), 1005);
  drag(bead(0, 'lower', 4), -40, 'touch');
  assert.equal(value(), 1009);
  drag(bead(0, 'lower', 2), +40, 'touch');
  assert.equal(value(), 1006);
});

await test('right mouse button does not move beads; a cancelled gesture is not a tap', () => {
  setValue(0);
  fire(bead(0, 'lower', 1), 'pointerdown', { clientY: 100 });
  fire(bead(0, 'lower', 1), 'pointercancel', { clientY: 100 });
  assert.equal(value(), 0);
  const ev = new (w.PointerEvent ?? w.MouseEvent)('pointerdown', { bubbles: true, button: 2, clientY: 5 });
  Object.defineProperty(ev, 'pointerId', { value: 9 });
  Object.defineProperty(ev, 'pointerType', { value: 'mouse' });
  bead(0, 'lower', 1).dispatchEvent(ev);
  fire(bead(0, 'lower', 1), 'pointerup', { pointerId: 9, clientY: 5 });
  assert.equal(value(), 0);
});

await test('keyboard: arrows, Home/End, PageUp/PageDown on a rod', () => {
  setValue(0);
  key(1, 'ArrowUp'); key(1, 'ArrowUp');
  assert.equal(value(), 20);
  key(1, 'End');
  assert.equal(value(), 90);
  key(1, 'ArrowDown');
  assert.equal(value(), 80);
  key(1, 'Home');
  key(1, 'PageUp');
  assert.equal(value(), 50);
  assert.equal($('.rod-group[data-place="1"]').getAttribute('aria-valuenow'), '5');
  key(1, 'PageDown');
  assert.equal(value(), 0);
  key(1, 'ArrowDown');
  assert.equal(value(), 0, 'cannot go below 0');
});

await test('numeric display + per-rod digits update in real time', () => {
  setValue(4573);
  assert.equal($('#sim-value').textContent, '4,573');
  assert.equal(digitsText(), '0004573'); // rods are drawn left→right from the highest place to the ones
});

await test('reset restores the lesson start position', () => {
  setValue(7);
  clickAct('reset');
  assert.equal(value(), 0);
});

/* ---------- guided learning ---------- */
await test('guided learning: every step can be completed and unlocks the next one', () => {
  const total = E.LESSONS.length;
  assert.match($('#sim-panel').textContent, new RegExp(`Step 1 of ${total}`));
  for (let i = 0; i < total - 1; i++) {
    const l = E.LESSONS[i];
    if (l.target !== null) {
      assert.equal($('#learn-next').disabled, true, `step ${i + 1} should start locked`);
      assert.equal(value(), l.start, `step ${i + 1} start position`);
      setValue(l.target);
      assert.match($('#learn-status').textContent, /Correct/);
    }
    assert.equal($('#learn-next').disabled, false, `step ${i + 1} should unlock`);
    clickAct('learn-next');
    assert.match($('#sim-panel').textContent, new RegExp(`Step ${i + 2} of ${total}`));
  }
  setValue(E.LESSONS[total - 1].target);
  assert.match($('#learn-status').textContent, /finished the guided lessons/);
  clickAct('learn-restart');
  assert.match($('#sim-panel').textContent, new RegExp(`Step 1 of ${total}`));
  assert.equal(value(), 0);
});

await test('guided learning: wrong value shows the current value, Previous works', () => {
  clickAct('learn-next'); // step 2: show 3
  key(0, 'End'); for (let i = 0; i < 5; i++) key(0, 'ArrowDown'); // 9 → 4 without passing through the goal 3
  assert.equal(value(), 4);
  assert.match($('#learn-status').textContent, /shows 4/);
  assert.equal($('#learn-next').disabled, true);
  clickAct('learn-prev');
  assert.match($('#sim-panel').textContent, /Step 1 of/);
});

/* ---------- practice ---------- */
const practice = () => {
  const big = $('.sim-q__big').textContent.replace(/,/g, '');
  const m = big.match(/^(\d+)(?: ([+−]) (\d+) = \?)?$/);
  assert.ok(m, `unexpected question text: ${big}`);
  return m[2] ? { type: m[2] === '+' ? 'add' : 'sub', a: +m[1], b: +m[3], answer: m[2] === '+' ? +m[1] + +m[3] : +m[1] - +m[3] } : { type: 'represent', a: +m[1], answer: +m[1] };
};
const score = () => $('#sim-score').textContent;

await test('practice: switching tab shows a question; first wrong check counts an attempt, no score', () => {
  tab('practice');
  assert.equal($('[data-tab="practice"]').getAttribute('aria-selected'), 'true');
  select('[data-field="type"]', 'represent');
  const q = practice();
  assert.equal(q.type, 'represent');
  assert.equal(value(), 0);
  setValue(q.answer === 9 ? 8 : q.answer + 1); // 1-digit numbers by default
  clickAct('p-check');
  assert.match($('#practice-feedback').textContent, /Not quite/);
  assert.equal(score(), '0 / 1');
  assert.equal($('#sim-streak').textContent, '0');
  // retry correctly → "correct" but no point
  setValue(q.answer);
  clickAct('p-check');
  assert.match($('#practice-feedback').textContent, /no score added/);
  assert.equal(score(), '0 / 1');
  assert.equal($('[data-act="p-check"]'), null, 'Check is replaced by Next question once solved');
  assert.ok($('[data-act="p-new"]'));
});

await test('practice: first-try correct answers score and build a streak', () => {
  for (let i = 1; i <= 3; i++) {
    clickAct('p-new');
    const q = practice();
    setValue(q.answer);
    clickAct('p-check');
    assert.match($('#practice-feedback').textContent, /^Correct! Well done/);
    assert.equal(score(), `${i} / ${i + 1}`);
    assert.equal($('#sim-streak').textContent, String(i));
  }
});

await test('practice: wrong answer resets the streak; reset score clears everything', () => {
  clickAct('p-new');
  const q = practice();
  setValue(q.answer === 1 ? 2 : q.answer - 1);
  clickAct('p-check');
  assert.equal($('#sim-streak').textContent, '0');
  assert.equal(score(), '3 / 5');
  clickAct('p-resetscore');
  assert.equal(score(), '0 / 0');
});

await test('practice: show answer fills the abacus and does not score', () => {
  clickAct('p-new');
  const q = practice();
  clickAct('p-reveal');
  assert.equal(value(), q.answer);
  assert.match($('#practice-feedback').textContent, /answer is/);
  assert.equal(score(), '0 / 1');
});

for (const type of ['add', 'sub']) {
  await test(`practice: ${type} questions (1-3 digits, preset on/off) check against real arithmetic`, () => {
    select('[data-field="type"]', type);
    for (const digits of [1, 2, 3]) {
      select('[data-field="digits"]', digits);
      for (const preset of [true, false]) {
        const box = $('[data-field="preset"]');
        if (box.checked !== preset) {
          box.checked = preset;
          box.dispatchEvent(new w.Event('change', { bubbles: true }));
        }
        for (let i = 0; i < 6; i++) {
          if (!$('[data-act="p-check"]')) clickAct('p-new');
          const q = practice();
          assert.equal(q.type, type);
          assert.equal(String(q.a).length, digits);
          assert.equal(value(), preset ? q.a : 0, 'start position');
          if (type === 'sub') assert.ok(q.a > q.b);
          // wrong first, then right
          setValue(q.answer + 1 <= 9999999 ? q.answer + 1 : q.answer - 1);
          clickAct('p-check');
          assert.match($('#practice-feedback').textContent, /Not quite/);
          setValue(q.answer);
          clickAct('p-check');
          assert.match($('#practice-feedback').textContent, /Correct/);
        }
      }
    }
  });
}

await test('practice: random mix produces all three question kinds', () => {
  select('[data-field="type"]', 'mix');
  const kinds = new Set();
  for (let i = 0; i < 60; i++) {
    kinds.add(practice().type);
    clickAct('p-new');
  }
  assert.deepEqual([...kinds].sort(), ['add', 'represent', 'sub']);
});

await test('practice: reset button restores the question start without scoring', () => {
  select('[data-field="type"]', 'add');
  select('[data-field="digits"]', 2);
  const box = $('[data-field="preset"]');
  if (!box.checked) { box.checked = true; box.dispatchEvent(new w.Event('change', { bubbles: true })); }
  const q = practice();
  setValue(q.a + 1 > 99999 ? 1 : q.a + 1);
  clickAct('reset');
  assert.equal(value(), q.a);
});

/* ---------- rods / place values ---------- */
await test('configurable place values: 3 → 13 rods; digits option follows; values fit', () => {
  tab('free');
  for (const rods of [3, 5, 9, 13, 7]) {
    select('#sim-rods', rods);
    assert.equal($$('.rod-group').length, rods);
    assert.equal($$('.bead').length, rods * 5);
    setValue(10 ** rods - 1);
    assert.equal(digitsText(), '9'.repeat(rods));
  }
  assert.deepEqual($$('.sim-place').map((e) => e.lastChild.textContent.trim()).slice(-4), ['1K', '100', '10', '1'], 'ones rod is the rightmost');
});

await test('guided mode refuses fewer than 4 rods (lessons need them)', () => {
  select('#sim-rods', 3);
  tab('learn');
  assert.equal($$('.rod-group').length, 4);
  assert.equal($('#sim-rods option[value="3"]').disabled, true);
  select('#sim-rods', 7);
});

/* ---------- free play ---------- */
const submit = (text) => {
  $('#sim-free-input').value = text;
  $('[data-free]').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
};
await test('free play: type a number to show it; invalid input is rejected', () => {
  tab('free');
  submit('4,573');
  assert.equal(value(), 4573);
  assert.equal($('#free-error').hidden, true);
  submit('9999999');
  assert.equal(value(), 9999999);
  for (const bad of ['', '-5', '12.5', 'abc', '99999999', '1e3']) {
    const before = value();
    submit(bad);
    assert.equal($('#free-error').hidden, false, `"${bad}" should be rejected`);
    assert.equal(value(), before);
  }
  submit('0');
  assert.equal(value(), 0);
});

/* ---------- sound ---------- */
await test('sound toggle is optional, off by default, persisted, and never throws', () => {
  assert.equal($('[data-act="sound"]').getAttribute('aria-checked'), 'false');
  click($('[data-act="sound"]'));
  assert.equal($('[data-act="sound"]').getAttribute('aria-checked'), 'true');
  assert.equal(JSON.parse(w.localStorage.getItem('sd_abacus_sound')), true);
  tap(bead(0, 'lower', 1)); // would play a click (no AudioContext in jsdom → silent)
  assert.equal(value(), 1);
  click($('[data-act="sound"]'));
  assert.equal(JSON.parse(w.localStorage.getItem('sd_abacus_sound')), false);
});

/* ---------- bilingual ---------- */
await test('language switch keeps the abacus and mode, and relabels everything', async () => {
  setValue(321);
  const { setLang } = await import('../js/core/i18n.js');
  setLang('bn');
  await sleep(50);
  assert.equal(value(), 321, 'abacus state survives the re-render');
  assert.equal($('h1').textContent.trim(), 'অ্যাবাকাস সিমুলেটর');
  assert.equal($('[data-tab="practice"]').textContent.trim(), 'অনুশীলন');
  assert.equal($('[data-act="reset"]').textContent.trim(), 'অ্যাবাকাস রিসেট');
  assert.equal($('[data-tab="free"]').getAttribute('aria-selected'), 'true');
  tab('practice');
  assert.match($('#sim-panel').textContent, /স্কোর/);
  setValue(0);
  tap(bead(0, 'lower', 2)); // pointer listeners are alive after the re-render
  assert.equal(value(), 2);
  setLang('en');
  await sleep(50);
  assert.equal($('h1').textContent.trim(), 'Abacus Simulator');
});

await test('no console errors during the whole run', () => {
  assert.deepEqual(errors, []);
});

console.log(`\n${n} abacus checks passed${failed ? `, ${failed} FAILED` : ''}`);
process.exit(failed ? 1 : 0);
