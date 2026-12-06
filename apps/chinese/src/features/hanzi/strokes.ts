import type { Pt, StrokeData } from './types';

export const hex = (c: string) => c.codePointAt(0)!.toString(16).padStart(4, '0');
export const strokeUrl = (c: string) => `${import.meta.env.BASE_URL}data/strokes/${hex(c)}.json`;

const cache = new Map<string, Promise<StrokeData>>();
export function loadStrokes(c: string): Promise<StrokeData> {
  let p = cache.get(c);
  if (!p) {
    p = fetch(strokeUrl(c)).then((r) => { if (!r.ok) throw new Error(`No stroke data for ${c}`); return r.json() as Promise<StrokeData>; });
    p.catch(() => cache.delete(c));
    cache.set(c, p);
  }
  return p;
}

/** Data space is y-up with the baseline at 900; the SVG viewBox is 0..1024 y-down. */
export const toView = (p: Pt): Pt => [p[0], 900 - p[1]];
export const medianView = (m: Pt[]): Pt[] => m.map(toView);

export const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const pathLength = (pts: Pt[]) => pts.slice(1).reduce((s, p, i) => s + dist(pts[i], p), 0);

/** n points evenly spaced along the polyline by arc length. */
export function resample(pts: Pt[], n: number): Pt[] {
  const total = pathLength(pts);
  if (pts.length === 1 || total === 0) return Array.from({ length: n }, () => pts[0]);
  const out: Pt[] = [];
  let seg = 0, acc = 0;
  for (let k = 0; k < n; k++) {
    const target = (total * k) / (n - 1);
    while (seg < pts.length - 2 && acc + dist(pts[seg], pts[seg + 1]) < target) { acc += dist(pts[seg], pts[seg + 1]); seg++; }
    const len = dist(pts[seg], pts[seg + 1]) || 1;
    const t = Math.min(1, Math.max(0, (target - acc) / len));
    out.push([pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * t, pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * t]);
  }
  return out;
}

export const MIN_DRAWN = 25;       // shorter than this is a tap, not a stroke
const MAX_AVG = 110;               // average distance to the reference path (view units of 1024)
const MAX_END = 190;               // start/end point distance: enforces direction

/**
 * Approximate check that a drawn polyline follows a reference stroke (both in view space).
 * It tests position, direction and rough length. It is NOT a handwriting-quality score.
 */
export function matchesStroke(drawn: Pt[], reference: Pt[]): boolean {
  if (drawn.length < 2 || pathLength(drawn) < MIN_DRAWN) return false;
  const d = resample(drawn, 10), r = resample(reference, 10);
  if (dist(d[0], r[0]) > MAX_END || dist(d[9], r[9]) > MAX_END) return false;
  const avg = d.reduce((s, p, i) => s + dist(p, r[i]), 0) / d.length;
  if (avg > MAX_AVG) return false;
  const lr = pathLength(reference);
  if (lr > 150) { const ratio = pathLength(drawn) / lr; if (ratio < 0.5 || ratio > 2) return false; }
  return true;
}

export type Judgement = { kind: 'correct' } | { kind: 'wrong-order'; index: number } | { kind: 'no-match' };

/** Judge a drawn stroke against the expected next stroke, noting if it matches a later one. */
export function judgeStroke(drawn: Pt[], refs: Pt[][], next: number): Judgement {
  if (matchesStroke(drawn, refs[next])) return { kind: 'correct' };
  for (let i = next + 1; i < refs.length; i++) if (matchesStroke(drawn, refs[i])) return { kind: 'wrong-order', index: i };
  return { kind: 'no-match' };
}
