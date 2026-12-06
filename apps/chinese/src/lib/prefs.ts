// Lightweight preferences in localStorage (theme, playback speed, UI language).
export interface Prefs {
  theme: 'light' | 'dark' | 'system';
  explanationLanguage: 'en' | 'bn' | 'both';
  audioRate: number;
  /** Playback rate used by every "Slow" audio button (pitch is preserved where the browser supports it). */
  slowRate: number;
}

const KEY = 'mm180:prefs';
const DEFAULTS: Prefs = { theme: 'system', explanationLanguage: 'both', audioRate: 1, slowRate: 0.6 };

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
