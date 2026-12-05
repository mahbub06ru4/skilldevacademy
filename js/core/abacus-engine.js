/**
 * Soroban engine — pure logic, no DOM. Used by the Abacus Simulator page and by tests/abacus.mjs.
 *
 * Standard Soroban rules
 *  - Every rod has ONE upper bead (heaven bead, worth 5) and FOUR lower beads (earth beads, worth 1 each).
 *  - A bead only counts when it is pushed TOWARD the reckoning bar (upper bead down, lower beads up).
 *  - One rod therefore shows a single digit 0-9:  digit = 5 × upper + lower   (upper ∈ {0,1}, lower ∈ {0..4}).
 *  - Rods represent place values. Rod index 0 is the ONES rod, index 1 the tens rod, and so on.
 *  - Lower beads are physically stacked: pushing bead k up also carries beads 1..k-1 with it,
 *    pulling bead k down also carries beads k+1..4 with it. (Beads are numbered 1..4 starting at the bar.)
 *
 * State is immutable: every operation returns a new state array.
 */

export const MAX_LOWER = 4;
export const MIN_RODS = 3;
export const MAX_RODS = 13; // 10^13 - 1 stays far below Number.MAX_SAFE_INTEGER

/** @typedef {{upper: 0|1, lower: 0|1|2|3|4}} Rod */

export const emptyState = (rods) => Array.from({ length: rods }, () => ({ upper: 0, lower: 0 }));

export const digitOf = (rod) => rod.upper * 5 + rod.lower;

export const valueOf = (state) => state.reduce((sum, rod, i) => sum + digitOf(rod) * 10 ** i, 0);

export const maxValue = (rods) => 10 ** rods - 1;

/** Digits of the abacus, most significant rod first (what you read left → right). */
export const digitsOf = (state) => state.map(digitOf).reverse();

/** Standard bead decomposition of one digit 0-9. */
export const rodFromDigit = (d) => {
  if (!Number.isInteger(d) || d < 0 || d > 9) throw new RangeError(`digit out of range: ${d}`);
  return d >= 5 ? { upper: 1, lower: d - 5 } : { upper: 0, lower: d };
};

export function stateFromValue(value, rods) {
  if (!Number.isInteger(value) || value < 0 || value > maxValue(rods)) throw new RangeError(`value ${value} does not fit on ${rods} rods`);
  const state = emptyState(rods);
  let rest = value;
  for (let i = 0; i < rods; i++) {
    state[i] = rodFromDigit(rest % 10);
    rest = Math.floor(rest / 10);
  }
  return state;
}

/** Is the state a legal Soroban position? */
export const isValidState = (state) =>
  state.every((r) => (r.upper === 0 || r.upper === 1) && Number.isInteger(r.lower) && r.lower >= 0 && r.lower <= MAX_LOWER);

const withRod = (state, place, rod) => state.map((r, i) => (i === place ? rod : r));

/** Move the upper bead of rod `place` toward the bar (down = counts as 5) or away from it. */
export function moveUpper(state, place, down) {
  const r = state[place];
  const upper = down ? 1 : 0;
  return r.upper === upper ? state : withRod(state, place, { ...r, upper });
}

/**
 * Move lower bead `k` (1..4, counted from the bar) of rod `place`.
 * up = true  → push toward the bar (bead k and every bead between it and the bar become active) ⇒ lower = k
 * up = false → pull away from the bar (bead k and every bead below it become inactive)           ⇒ lower = k - 1
 */
export function moveLower(state, place, k, up) {
  if (!Number.isInteger(k) || k < 1 || k > MAX_LOWER) throw new RangeError(`lower bead index out of range: ${k}`);
  const r = state[place];
  const lower = up ? Math.max(r.lower, k) : Math.min(r.lower, k - 1);
  return lower === r.lower ? state : withRod(state, place, { ...r, lower });
}

/** Show digit `d` (0-9) on one rod using the standard bead decomposition (keyboard / programmatic use). */
export function setDigit(state, place, d) {
  const rod = rodFromDigit(Math.max(0, Math.min(9, d)));
  const r = state[place];
  return r.upper === rod.upper && r.lower === rod.lower ? state : withRod(state, place, rod);
}

/** A tap on a bead: moves it to the opposite side of where it currently is. */
export function tapUpper(state, place) {
  return moveUpper(state, place, state[place].upper === 0);
}
export function tapLower(state, place, k) {
  return moveLower(state, place, k, state[place].lower < k);
}

/** Resize the abacus keeping the existing low-order rods. */
export function resizeState(state, rods) {
  if (rods <= state.length) return state.slice(0, rods).map((r) => ({ ...r }));
  return [...state.map((r) => ({ ...r })), ...emptyState(rods - state.length)];
}

export const formatNumber = (n) => Number(n).toLocaleString('en-US');

/* ------------------------------ exercises ------------------------------ */

/** Smallest / largest number with `digits` digits (1-digit range starts at 1 so "0" is never asked). */
export const digitRange = (digits) => [digits === 1 ? 1 : 10 ** (digits - 1), 10 ** digits - 1];

const randInt = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));

export const QUESTION_TYPES = ['represent', 'add', 'sub'];

/**
 * Random question. `type` is 'represent' | 'add' | 'sub' | 'mix'.
 * Guarantees: answers are non-negative integers that fit on `rods` rods; subtraction never goes below zero.
 * @param {{type?: string, digits?: number, rods: number}} opts
 * @param {() => number} rng  returns [0,1) — injectable for tests
 */
export function generateQuestion({ type = 'mix', digits = 1, rods }, rng = Math.random) {
  const d = Math.max(1, Math.min(digits, rods));
  const kind = type === 'mix' ? QUESTION_TYPES[randInt(rng, 0, QUESTION_TYPES.length - 1)] : type;
  const [lo, hi] = digitRange(d);
  const cap = maxValue(rods);

  if (kind === 'represent') {
    const n = randInt(rng, lo, hi);
    return { type: 'represent', a: n, b: null, answer: n };
  }
  if (kind === 'add') {
    for (let tries = 0; tries < 200; tries++) {
      const a = randInt(rng, lo, hi);
      const b = randInt(rng, lo, hi);
      if (a + b <= cap) return { type: 'add', a, b, answer: a + b };
    }
    // only reachable for degenerate configs; 1-digit numbers always fit on >= 3 rods
    return { type: 'add', a: lo, b: lo, answer: lo + lo };
  }
  // subtraction: a > b so the result is a positive number
  for (let tries = 0; tries < 200; tries++) {
    const a = randInt(rng, lo, hi);
    const b = randInt(rng, lo, hi);
    if (a > b) return { type: 'sub', a, b, answer: a - b };
  }
  return { type: 'sub', a: lo + 1, b: lo, answer: 1 };
}

/** Compare what is on the abacus with the expected answer. */
export function checkAnswer(state, answer) {
  const value = valueOf(state);
  return { correct: value === answer, value };
}

/* ------------------------------ guided lessons ------------------------------ */
/**
 * Guided "Learn" steps. `start` presets a number on the abacus, `target` is the number the learner must reach
 * (steps without a target are read-only explanations). Wording lives in data/abacus-sim.js (same order).
 */
export const LESSONS = [
  { id: 'parts', start: 0, target: null },
  { id: 'ones', start: 0, target: 3 },
  { id: 'five', start: 0, target: 5 },
  { id: 'combine', start: 0, target: 8 },
  { id: 'nine', start: 0, target: 9 },
  { id: 'ten', start: 9, target: 10 },
  { id: 'place', start: 0, target: 246 },
  { id: 'thousand', start: 0, target: 1508 },
  { id: 'add', start: 23, target: 37 },
  { id: 'sub', start: 52, target: 31 },
];
