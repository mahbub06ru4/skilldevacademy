// Expands content/listening/dialogues.mjs into content/listening/dialogues.json.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as src from '../content/listening/dialogues.mjs';

export const buildDialogues = () => JSON.parse(JSON.stringify(src.dialogues));

if (import.meta.filename === process.argv[1]) {
  const out = resolve(import.meta.dirname, '../content/listening/dialogues.json');
  writeFileSync(out, JSON.stringify(buildDialogues(), null, 2) + '\n');
  console.log('Wrote', out);
}
