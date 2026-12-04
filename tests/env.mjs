// Minimal browser environment for running the site's ES modules under Node (jsdom).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

export const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function setupDom(htmlFile, query = '', lang = 'bn') {
  const abs = path.join(ROOT_DIR, htmlFile);
  const html = fs.readFileSync(abs, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '');
  const url = `http://127.0.0.1:8080/${htmlFile}${query}`;
  const dom = new JSDOM(html, { url, pretendToBeVisual: true });
  const w = dom.window;
  w.matchMedia ??= () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  w.scrollTo = () => {};
  w.open = (...a) => { w.__opened = a; return null; };
  w.Element.prototype.scrollIntoView = () => {};
  w.localStorage.setItem('sd_lang', JSON.stringify(lang));

  const define = (k, v) => Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
  define('window', w);
  define('document', w.document);
  define('localStorage', w.localStorage);
  define('location', w.location);
  define('history', w.history);
  define('navigator', w.navigator);
  define('CustomEvent', w.CustomEvent);
  define('Event', w.Event);
  define('FormData', w.FormData);
  define('HTMLElement', w.HTMLElement);
  define('getComputedStyle', w.getComputedStyle.bind(w));
  define('requestAnimationFrame', (fn) => setTimeout(fn, 0));
  define('matchMedia', w.matchMedia);
  return { dom, w, document: w.document };
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
