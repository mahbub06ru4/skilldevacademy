// Expands content/grammar/grammar.mjs into content/grammar/grammar.json.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as src from '../content/grammar/grammar.mjs';

export const buildGrammar = () => JSON.parse(JSON.stringify(src.topics));

if (import.meta.filename === process.argv[1]) {
  const out = resolve(import.meta.dirname, '../content/grammar/grammar.json');
  writeFileSync(out, JSON.stringify(buildGrammar(), null, 2) + '\n');
  console.log('Wrote', out);
}
