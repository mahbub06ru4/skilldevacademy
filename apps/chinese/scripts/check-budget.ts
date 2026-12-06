// Performance budget for the built site (run after `npm run build`). Sizes are gzip bytes.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { gzipSync } from 'node:zlib';

export const BUDGET = { entryJs: 150_000, anyJsChunk: 100_000, totalJs: 450_000, css: 20_000, fontCss: 100_000 };
export interface Row { file: string; kind: 'entry' | 'js' | 'css' | 'fontcss'; gzip: number }

export function measure(dist: string): Row[] {
  const assets = resolve(dist, 'assets');
  const html = readFileSync(resolve(dist, 'index.html'), 'utf8');
  const entry = /assets\/(index-[^"']+\.js)/.exec(html)?.[1];
  return readdirSync(assets).filter((f) => /\.(js|css)$/.test(f)).map((f) => ({
    file: f, kind: f.endsWith('.css') ? (/@font-face/.test(readFileSync(resolve(assets, f), 'utf8')) ? 'fontcss' as const : 'css' as const) : f === entry ? 'entry' as const : 'js' as const, gzip: gzipSync(readFileSync(resolve(assets, f))).length,
  }));
}

export function check(rows: Row[], b = BUDGET): string[] {
  const out: string[] = [];
  const entry = rows.filter((r) => r.kind === 'entry');
  if (entry.length !== 1) out.push(`expected one entry chunk, found ${entry.length}`);
  for (const r of entry) if (r.gzip > b.entryJs) out.push(`entry ${r.file}: ${r.gzip} B gzip > ${b.entryJs}`);
  for (const r of rows.filter((x) => x.kind === 'js')) if (r.gzip > b.anyJsChunk) out.push(`chunk ${r.file}: ${r.gzip} B gzip > ${b.anyJsChunk}`);
  const total = rows.filter((r) => r.kind === 'js' || r.kind === 'entry').reduce((n, r) => n + r.gzip, 0);
  if (total > b.totalJs) out.push(`total JS: ${total} B gzip > ${b.totalJs}`);
  for (const r of rows.filter((x) => x.kind === 'css')) if (r.gzip > b.css) out.push(`css ${r.file}: ${r.gzip} B gzip > ${b.css}`);
  for (const r of rows.filter((x) => x.kind === 'fontcss')) if (r.gzip > b.fontCss) out.push(`font css ${r.file}: ${r.gzip} B gzip > ${b.fontCss} (loaded after first paint)`);
  return out;
}

if (import.meta.filename === process.argv[1]) {
  const dist = resolve(import.meta.dirname, '../dist');
  if (!existsSync(dist)) { console.error('dist/ missing: run `npm run build` first'); process.exit(2); }
  const rows = measure(dist).sort((a, b) => b.gzip - a.gzip);
  const entry = rows.find((r) => r.kind === 'entry');
  const total = rows.filter((r) => r.kind === 'js' || r.kind === 'entry').reduce((n, r) => n + r.gzip, 0);
  const fontCss = rows.filter((r) => r.kind === 'fontcss').reduce((n, r) => n + r.gzip, 0);
  const fonts = readdirSync(resolve(dist, 'assets')).filter((f) => f.endsWith('.woff2')).reduce((n, f) => n + statSync(resolve(dist, 'assets', f)).size, 0);
  console.log(`Entry JS (loaded on every page): ${entry ? (entry.gzip / 1024).toFixed(1) : '?'} KB gzip (budget ${(BUDGET.entryJs / 1024).toFixed(0)} KB)`);
  console.log(`All JS: ${(total / 1024).toFixed(1)} KB gzip across ${rows.filter((r) => r.kind === 'js' || r.kind === 'entry').length} files; critical CSS ${(rows.filter((r) => r.kind === 'css').reduce((n, r) => n + r.gzip, 0) / 1024).toFixed(1)} KB gzip; font CSS (after first paint) ${(fontCss / 1024).toFixed(1)} KB gzip`);
  console.log(`Font files shipped: ${(fonts / 1048576).toFixed(1)} MB total (the browser downloads only the unicode-range subsets a page uses)`);
  const problems = check(rows);
  for (const p of problems) console.log('OVER BUDGET', p);
  process.exit(problems.length ? 1 : 0);
}
