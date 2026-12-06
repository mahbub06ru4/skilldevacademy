// Expands content/hanzi/characters.mjs into content/hanzi/characters.json.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as src from '../content/hanzi/characters.mjs';

export const buildHanzi = () => JSON.parse(JSON.stringify(src));

if (import.meta.filename === process.argv[1]) {
  const out = resolve(import.meta.dirname, '../content/hanzi/characters.json');
  writeFileSync(out, JSON.stringify(buildHanzi(), null, 2) + '\n');
  console.log('Wrote', out);
}
