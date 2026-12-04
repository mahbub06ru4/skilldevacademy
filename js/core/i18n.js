import { SITE } from '../config.js';
import { UI } from '../data/ui.js';
import { storage } from './dom.js';

let lang = storage.get(SITE.storage.lang, 'bn');
if (lang !== 'bn' && lang !== 'en') lang = 'bn';
document.documentElement.lang = lang;

export const getLang = () => lang;

export function setLang(next) {
  if (next === lang || (next !== 'bn' && next !== 'en')) return;
  lang = next;
  storage.set(SITE.storage.lang, lang);
  document.documentElement.lang = lang;
  window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

/** UI string by key. */
export const t = (key) => UI[lang]?.[key] ?? UI.en[key] ?? key;

/** Pick the current language from a {bn, en} object (or return plain strings as-is). */
export const tr = (v) => {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return v[lang] ?? v.en ?? v.bn ?? '';
};

/** Build a {bn,en} pair. */
export const L = (bn, en) => ({ bn, en });

/** Format money, e.g. ৳1,000 */
export const money = (n) => SITE.currency + Number(n).toLocaleString('en-US');

/** Update elements that carry data-i18n / data-i18n-attr markers. */
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    // format: "placeholder:key;aria-label:key2"
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (attr && key) el.setAttribute(attr.trim(), t(key.trim()));
    });
  });
}
