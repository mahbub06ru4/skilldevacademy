// Expands content/exercises/exercises.mjs into content/exercises/exercises.json.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as src from '../content/exercises/exercises.mjs';

export const buildSets = () => JSON.parse(JSON.stringify(src.sets));

if (import.meta.filename === process.argv[1]) {
  const out = resolve(import.meta.dirname, '../content/exercises/exercises.json');
  writeFileSync(out, JSON.stringify(buildSets(), null, 2) + '\n');
  console.log('Wrote', out);
}
