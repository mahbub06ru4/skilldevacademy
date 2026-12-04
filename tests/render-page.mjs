// Child process: renders ONE page and prints a JSON report. Used by smoke.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { setupDom, sleep, ROOT_DIR } from './env.mjs';

const [file, query = '', lang = 'bn'] = process.argv.slice(2);
const { w, document } = setupDom(file, query, lang);

const errors = [];
const origErr = console.error;
console.error = (...a) => errors.push(a.map(String).join(' '));
w.addEventListener('error', (e) => errors.push(String(e.message)));
process.on('unhandledRejection', (e) => errors.push('unhandledRejection: ' + (e?.stack ?? e)));

await import('../js/main.js');
await sleep(250);

const app = document.getElementById('app');
const problems = [];
const text = document.body.textContent;
if (!app || app.innerHTML.trim().length < 200) problems.push('page body empty / too short');
if (/undefined|\[object Object\]|NaN/.test(text)) problems.push('"undefined/[object Object]/NaN" found in visible text');
if (!document.body.classList.contains('is-ready')) problems.push('body not ready');
if (document.querySelectorAll('h1').length !== 1) problems.push(`expected exactly 1 <h1>, found ${document.querySelectorAll('h1').length}`);
if (!document.title || document.title === 'undefined') problems.push('missing title');
if (document.documentElement.lang && lang && !document.documentElement.lang.startsWith(lang)) problems.push(`html lang=${document.documentElement.lang} but wanted ${lang}`);

// Every internal link and asset must exist on disk (resolved against the page URL).
const base = new URL(w.location.href);
const missing = new Set();
const check = (ref) => {
  if (!ref || /^(mailto:|tel:|javascript:|data:|#|https?:\/\/(?!127\.0\.0\.1))/.test(ref)) return;
  const u = new URL(ref, base);
  if (u.origin !== base.origin) return;
  let p = decodeURIComponent(u.pathname);
  const f = path.join(ROOT_DIR, p.endsWith('/') ? p + 'index.html' : p);
  if (!fs.existsSync(f)) missing.add(ref);
};
document.querySelectorAll('[href]').forEach((el) => check(el.getAttribute('href')));
document.querySelectorAll('[src]').forEach((el) => check(el.getAttribute('src')));
if (missing.size) problems.push('broken refs: ' + [...missing].join(', '));

// Images need alt attribute; buttons need accessible names.
document.querySelectorAll('img:not([alt])').forEach(() => problems.push('img without alt'));
document.querySelectorAll('button').forEach((b) => {
  if (!(b.textContent.trim() || b.getAttribute('aria-label') || b.getAttribute('title'))) problems.push('button without accessible name: ' + b.outerHTML.slice(0, 80));
});

console.log(JSON.stringify({ file, query, lang, title: document.title, problems, errors, h1: document.querySelector('h1')?.textContent.trim() }));
process.exit(0);
