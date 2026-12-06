// Lists every text that needs a human/reviewed recording, with the id and path to use in the manifest.
// Usage: npm run audio:plan  ->  content/audio-plan.csv
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadContent } from './validate/index';

export interface PlanRow { id: string; folder: string; text: string; reading: string; kind: string; source: string; hasAudio: boolean }
const root = resolve(import.meta.dirname, '..');
const readJson = (p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8'));

export function buildAudioPlan(): PlanRow[] {
  const { vocab, audio } = loadContent();
  const have = new Set((audio as { id: string }[]).map((a) => a.id));
  const rows: PlanRow[] = [];
  const add = (id: string, folder: string, text: string, reading: string, kind: string, source: string, current: string | null | undefined) =>
    rows.push({ id: current ?? `a-${id}`, folder, text, reading, kind, source, hasAudio: !!current && have.has(current) });
  for (const v of vocab) {
    add(v.id, 'vocabulary', v.text, v.reading, 'word', v.id, v.audioId);
    add(`${v.id}-ex`, 'sentences', v.example.text, v.example.reading, 'sentence', v.id, v.example.audioId);
  }
  for (const d of readJson('content/listening/dialogues.json') as { lines: { id: string; text: string; reading: string; audioId: string | null }[] }[])
    for (const l of d.lines) add(l.id, 'dialogues', l.text, l.reading, 'dialogue line', l.id, l.audioId);
  for (const t of readJson('content/grammar/grammar.json') as { id: string; examples: { text: string; reading: string }[] }[])
    t.examples.forEach((e, i) => add(`${t.id}-ex${i + 1}`, 'sentences', e.text, e.reading, 'grammar example', t.id, null));
  return rows;
}

export const toCsv = (rows: PlanRow[]) =>
  ['id,file,text,reading,kind,source,recorded', ...rows.map((r) => [r.id, `audio/${r.folder}/${r.id}.mp3`, r.text, r.reading, r.kind, r.source, r.hasAudio ? 'yes' : 'no'].map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n') + '\n';

if (import.meta.filename === process.argv[1]) {
  const rows = buildAudioPlan();
  writeFileSync(resolve(root, 'content/audio-plan.csv'), toCsv(rows));
  console.log(`Wrote content/audio-plan.csv: ${rows.length} items, ${rows.filter((r) => r.hasAudio).length} recorded, ${rows.filter((r) => !r.hasAudio).length} still needed.`);
}
