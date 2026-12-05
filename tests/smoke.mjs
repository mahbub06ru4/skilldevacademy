// Renders every page in Bangla and English in a fresh process and reports problems.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { COURSES } from '../js/data/courses.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const pages = [
  ['index.html'], ['404.html'],
  ...['about', 'founder', 'courses', 'free-class', 'abacus-simulator', 'cart', 'favourites', 'checkout', 'contact', 'privacy', 'terms', 'refund'].map((p) => [`pages/${p}.html`]),
  ...COURSES.map((c) => ['pages/course.html', `?id=${c.id}`]),
  ['pages/course.html', '?id=does-not-exist'],
  ['pages/course.html', '?id=software&pkg=android'],
];

let failed = 0;
for (const [file, query = ''] of pages) {
  for (const lang of ['bn', 'en']) {
    const r = spawnSync('node', [path.join(here, 'render-page.mjs'), file, query, lang], { encoding: 'utf8' });
    const line = r.stdout.trim().split('\n').pop();
    let rep;
    try { rep = JSON.parse(line); } catch { rep = { problems: ['crashed: ' + (r.stderr || r.stdout).slice(0, 400)], errors: [] }; }
    const bad = rep.problems.length || rep.errors.length;
    if (bad) failed++;
    console.log(`${bad ? 'FAIL' : ' ok '}  ${file}${query} [${lang}]  ${rep.h1 ?? ''}`.slice(0, 140));
    [...rep.problems, ...rep.errors].forEach((p) => console.log('        - ' + String(p).slice(0, 300)));
  }
}
console.log(failed ? `\n${failed} page render(s) FAILED` : '\nAll pages rendered cleanly in both languages.');
process.exit(failed ? 1 : 0);
