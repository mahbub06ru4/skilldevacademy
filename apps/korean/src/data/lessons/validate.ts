import { bdLesson } from '../curriculum/bd-edition';
import { LESSONS } from './index';

const KO = /^[가-힣0-9 ?.,!'~]+$/;
const BN = /[ঀ-৿]/;

/** Returns a list of problems; empty means the lesson data is consistent. */
export function validateLessons(lessons = LESSONS): string[] {
  const e: string[] = [];
  const ids = new Set<string>();
  const uniq = (id: string) => { if (ids.has(id)) e.push(`duplicate id ${id}`); ids.add(id); };
  const ko = (id: string, s: string) => { if (!KO.test(s)) e.push(`${id}: Korean text has non-Hangul characters: ${s}`); };
  for (const l of lessons) {
    const meta = bdLesson(l.unit);
    if (!meta || meta.n < 3 || l.id !== `l${String(l.unit).padStart(2, '0')}`) e.push(`${l.id}: not a lesson of the Bangla edition (3 to 60)`);
    if (l.objectives.length < 2) e.push(`${l.id}: needs objectives`);
    if (l.vocabulary.length < 10) e.push(`${l.id}: fewer than 10 vocabulary items`);
    if (l.grammar.length !== 2) e.push(`${l.id}: expected 2 grammar points`);
    if (l.dialogues.length !== 2) e.push(`${l.id}: expected 2 dialogues`);
    if (l.questions.length < 8) e.push(`${l.id}: fewer than 8 questions`);
    for (const v of l.vocabulary) {
      uniq(v.id); ko(v.id, v.ko); ko(v.id, v.example.ko);
      const stem = v.ko.endsWith('하다') ? v.ko.slice(0, -2) : v.ko.endsWith('다') ? v.ko.slice(0, -1) : v.ko;
      if (!v.example.ko.includes(stem)) e.push(`${v.id}: example does not use the word`);
      if (!BN.test(v.bn) || !BN.test(v.example.bn)) e.push(`${v.id}: missing Bangla`);
      if (!v.en || !v.romanization || v.unitId !== l.id) e.push(`${v.id}: incomplete`);
      if (v.verification !== 'draft') e.push(`${v.id}: original content must stay draft until reviewed`);
    }
    for (const g of l.grammar) {
      uniq(g.id);
      if (g.examples.length < 3 || !g.commonMistakes.length || !BN.test(g.bn) || !g.en) e.push(`${g.id}: incomplete grammar point`);
      g.examples.forEach((x) => ko(g.id, x.ko));
    }
    for (const d of l.dialogues) for (const line of d.lines) { ko(`${l.id}/${d.id}`, line.ko); if (!BN.test(line.bn)) e.push(`${l.id}/${d.id}: missing Bangla`); }
    for (const q of l.questions) {
      uniq(q.id);
      if (new Set(q.options).size !== 4) e.push(`${q.id}: options not unique`);
      if (![0, 1, 2, 3].includes(q.answerIndex)) e.push(`${q.id}: bad answer index`);
      if (!q.explanationBn || !q.explanationEn || !BN.test(q.explanationBn)) e.push(`${q.id}: missing explanation`);
      if (q.unitId !== l.id || q.origin !== 'practice') e.push(`${q.id}: wrong unit or origin`);
    }
  }
  return e;
}
