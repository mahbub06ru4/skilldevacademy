// Expands content/lessons/source/dNNN.mjs into content/lessons/dNNN.json and content/vocabulary/dNNN.json.
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Lesson, VocabItem } from '@skilldev/core';

const root = resolve(import.meta.dirname, '..');
const srcDir = resolve(root, 'content/lessons/source');

export async function buildAll(): Promise<{ file: string; lesson: Lesson; vocab: VocabItem[] }[]> {
  const files = readdirSync(srcDir).filter((f) => /^d\d{3}\.mjs$/.test(f)).sort();
  const out = [];
  for (const f of files) {
    const m = await import(resolve(srcDir, f));
    out.push({ file: f.replace('.mjs', ''), lesson: m.lesson as Lesson, vocab: m.vocabulary as VocabItem[] });
  }
  return out;
}

if (import.meta.filename === process.argv[1]) {
  mkdirSync(resolve(root, 'content/vocabulary'), { recursive: true });
  for (const { file, lesson, vocab } of await buildAll()) {
    writeFileSync(resolve(root, `content/lessons/${file}.json`), JSON.stringify(lesson, null, 2) + '\n');
    writeFileSync(resolve(root, `content/vocabulary/${file}.json`), JSON.stringify(vocab, null, 2) + '\n');
    console.log('Wrote', file);
  }
}
