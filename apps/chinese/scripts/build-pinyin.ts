// Expands content/pinyin/pinyin.mjs into content/pinyin/pinyin.json.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as src from '../content/pinyin/pinyin.mjs';
import type { PinyinData } from '../src/features/pinyin/types';

export const buildPinyin = (): PinyinData => JSON.parse(JSON.stringify(src)) as PinyinData;

if (import.meta.filename === process.argv[1]) {
  const out = resolve(import.meta.dirname, '../content/pinyin/pinyin.json');
  writeFileSync(out, JSON.stringify(buildPinyin(), null, 2) + '\n');
  console.log('Wrote', out);
}
