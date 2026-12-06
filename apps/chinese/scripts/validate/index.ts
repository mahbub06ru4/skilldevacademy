import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateContent, validateCurriculum, type CurriculumPlan, type Lesson, type VocabItem } from '@skilldev/core';
import { validateChinese, validatePinyinData, validateHanzi, validateGrammar, validateDialogues, validateExercises } from './zh';
import type { PinyinData } from '../../src/features/pinyin/types';

const root = resolve(import.meta.dirname, '../..');
const read = (p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8'));
const readDir = <T>(dir: string): T[] =>
  readdirSync(resolve(root, dir)).filter((f) => f.endsWith('.json')).sort().map((f) => read(`${dir}/${f}`));

export function loadContent() {
  return {
    vocab: readDir<VocabItem[]>('content/vocabulary').flat(),
    lessons: readDir<Lesson>('content/lessons'),
    audio: read('content/audio-manifest.json'),
    plan: read('content/curriculum/curriculum.json') as CurriculumPlan,
  };
}

export function runAll() {
  const { vocab, lessons, audio, plan } = loadContent();
  const issues = [
    ...validateContent(vocab, lessons, audio, (f) => existsSync(resolve(root, 'public', f))),
    ...validateChinese(vocab, lessons),
    ...validatePinyinData(read('content/pinyin/pinyin.json') as PinyinData),
    ...validateCurriculum(plan),
    ...validateHanzi(
      read('content/hanzi/characters.json'),
      vocab,
      (c) => { const f = resolve(root, 'public/data/strokes', `${c.codePointAt(0)!.toString(16).padStart(4, '0')}.json`); return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null; },
      existsSync(resolve(root, 'public/data/strokes/ARPHICPL.TXT')),
    ),
  ];
  issues.push(...validateGrammar(read('content/grammar/grammar.json'), read('content/pinyin/pinyin.json') as PinyinData));
  issues.push(...validateDialogues(read('content/listening/dialogues.json'), read('content/pinyin/pinyin.json') as PinyinData, new Set((audio as { id: string }[]).map((a) => a.id))));
  issues.push(...validateExercises(read('content/exercises/exercises.json'), read('content/grammar/grammar.json'), read('content/pinyin/pinyin.json') as PinyinData));
  // every authored lesson must map to a curriculum day
  const days = new Map(plan.days.map((d) => [d.id, d]));
  for (const l of lessons) {
    const d = days.get(l.dayId);
    if (!d || d.day !== l.day) issues.push({ severity: 'error', where: l.id, message: `lesson does not match curriculum day ${l.dayId}` });
  }
  return { issues, counts: { vocab: vocab.length, lessons: lessons.length } };
}

if (import.meta.filename === process.argv[1]) {
  const { issues, counts } = runAll();
  const errors = issues.filter((i) => i.severity === 'error');
  for (const i of errors) console.log(`ERROR    ${i.where}: ${i.message}`);
  const warns = issues.filter((i) => i.severity === 'warning');
  const grouped = new Map<string, number>();
  for (const w of warns) grouped.set(w.message, (grouped.get(w.message) ?? 0) + 1);
  for (const [m, n] of grouped) console.log(`WARNING  ${n}x ${m}`);
  console.log(`Content validation: ${counts.lessons} lesson(s), ${counts.vocab} vocabulary item(s): ${errors.length} error(s), ${warns.length} warning(s).`);
  process.exit(errors.length ? 1 : 0);
}
