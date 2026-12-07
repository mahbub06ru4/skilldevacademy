// Lightweight preferences in localStorage (theme, playback speed, UI language).
export interface Prefs {
  theme: 'light' | 'dark' | 'system';
  /** What to show beside Korean text: Korean only, Korean + Bangla, or Korean + Bangla + English. */
  displayMode: 'ko' | 'ko-bn' | 'ko-bn-en';
  audioRate: number;
  /** Playback rate used by every "Slow" audio button (pitch is preserved where the browser supports it). */
  slowRate: number;
}

const KEY = 'eps180:prefs';
const DEFAULTS: Prefs = { theme: 'system', displayMode: 'ko-bn', audioRate: 1, slowRate: 0.6 };

export function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function savePrefs(p: Prefs): void {
  localStorage.setItem(KEY, JSON.stringify(p));
}
