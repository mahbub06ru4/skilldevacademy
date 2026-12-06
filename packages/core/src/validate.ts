import { SECTION_KEYS, type Bi, type Lesson, type Question } from './lesson';
import type { AudioEntry, VocabItem } from './types';

export interface Issue {
  severity: 'error' | 'warning';
  where: string;
  message: string;
}

const blank = (s: unknown) => typeof s !== 'string' || s.trim() === '';
const blankBi = (b: Bi | undefined) => !b || blank(b.en) || blank(b.bn);

export function validateQuestion(q: Question, report: (where: string, msg: string) => void): void {
  if (blankBi(q.prompt)) report(q.id, 'question prompt needs English and Bangla');
  if (blankBi(q.explanation)) report(q.id, 'missing explanation (English and Bangla)');
  if (!q.answer || q.answer.length === 0 || q.answer.some(blank)) return report(q.id, 'missing answer key');
  if (q.kind === 'mcq') {
    if (!q.options || q.options.length < 2) report(q.id, 'mcq needs at least 2 options');
    else {
      if (new Set(q.options).size !== q.options.length) report(q.id, 'duplicate options');
      if (q.answer.length !== 1 || !q.options.includes(q.answer[0])) report(q.id, 'answer not among options');
    }
  } else if (q.kind === 'order') {
    const t = [...(q.tokens ?? [])].sort().join('|');
    if (t !== [...q.answer].sort().join('|')) report(q.id, 'order tokens must be a permutation of the answer');
    if (q.tokens && q.tokens.join('|') === q.answer.join('|')) report(q.id, 'order tokens are presented already solved');
  }
}

export function validateContent(
  vocab: VocabItem[],
  lessons: Lesson[],
  audio: AudioEntry[],
  fileExists: (file: string) => boolean,
): Issue[] {
  const out: Issue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });
  const warn = (where: string, message: string) => out.push({ severity: 'warning', where, message });

  const audioIds = new Set<string>();
  for (const a of audio) {
    if (audioIds.has(a.id)) err(a.id, 'duplicate audio id');
    audioIds.add(a.id);
    if (!fileExists(a.file)) err(a.id, `audio file missing: ${a.file}`);
  }
  const checkAudio = (where: string, id: string | null | undefined) => {
    if (id == null) warn(where, 'no recorded audio (browser synthetic voice fallback only)');
    else if (!audioIds.has(id)) err(where, `audio not in manifest: ${id}`);
  };

  const vocabIds = new Set<string>();
  const seenText = new Map<string, string>();
  for (const v of vocab) {
    if (vocabIds.has(v.id)) err(v.id, 'duplicate vocabulary id');
    vocabIds.add(v.id);
    const prev = seenText.get(v.text);
    if (prev) err(v.id, `duplicate vocabulary entry "${v.text}" (also ${prev})`);
    seenText.set(v.text, v.id);
    for (const f of ['text', 'reading', 'en', 'bn', 'bnPron', 'category', 'sourceId'] as const) {
      if (blank(v[f])) err(v.id, `missing ${f}`);
    }
    for (const f of ['text', 'reading', 'en', 'bn'] as const) {
      if (blank(v.example?.[f])) err(v.id, `missing example.${f}`);
    }
    checkAudio(v.id, v.audioId);
    checkAudio(`${v.id}/example`, v.example?.audioId);
    if (v.verification === 'needs-review') warn(v.id, 'flagged for human review');
  }

  const seenLesson = new Set<string>();
  const days = new Set<number>();
  const allQ = new Set<string>();
  for (const l of lessons) {
    if (seenLesson.has(l.id)) err(l.id, 'duplicate lesson id');
    seenLesson.add(l.id);
    if (days.has(l.day)) err(l.id, `duplicate day ${l.day}`);
    days.add(l.day);
    if (l.day < 1 || l.day > 180) err(l.id, `day out of range: ${l.day}`);
    if (l.reviewStatus === 'needs-review') warn(l.id, 'flagged for human review');

    const need = (ok: boolean, what: string) => { if (!ok) err(l.id, `empty or incomplete section: ${what}`); };
    need(l.objectives.length > 0 && l.objectives.every((o) => !blankBi(o)), 'objectives');
    need(l.day === 1 ? l.revision === null : !!l.revision && l.revision.items.length > 0 && !blankBi(l.revision.summary), 'revision');
    need(!blankBi(l.introduction), 'introduction');
    need(l.theory.length > 0 && l.theory.every((t) => !blankBi(t.heading) && !blankBi(t.body)), 'theory');
    need(l.vocabIds.length > 0, 'vocabulary');
    need(l.pronunciation.length > 0 && l.pronunciation.every((t) => !blankBi(t.body)), 'pronunciation');
    need(l.characters.length > 0 && l.characters.every((c) => !blank(c.text) && !blank(c.reading) && !blankBi(c.note)), 'characters');
    need(l.grammar.length > 0 && l.grammar.every((g) => !blankBi(g.body)), 'grammar');
    need(l.examples.length > 0, 'examples');
    need(!blankBi(l.explanation), 'explanation');
    need(l.audioPractice.vocabIds.length > 0 && !blankBi(l.audioPractice.instruction), 'audioPractice');
    need(l.listening.length > 0, 'listening');
    need(l.speaking.length > 0 && l.speaking.every((s) => !blank(s.target) && !blank(s.reading) && !blankBi(s.prompt)), 'speaking');
    need(!blank(l.reading.passage.text) && l.reading.questions.length > 0, 'reading');
    need(l.writing.length > 0, 'writing');
    need(l.quiz.length >= 3, 'quiz (at least 3 questions)');
    need(l.homework.length > 0 && l.homework.every((h) => !blankBi(h)), 'homework');
    need(l.assessment.length >= 3, 'assessment (at least 3 questions)');
    if (SECTION_KEYS.length !== 19) err(l.id, 'internal: section list must have 19 entries');

    for (const id of [...l.vocabIds, ...l.audioPractice.vocabIds]) if (!vocabIds.has(id)) err(l.id, `unknown vocab reference: ${id}`);
    for (const e of l.examples) checkAudio(`${l.id}/${e.id}`, e.audioId);
    const questions = [...l.listening, ...l.reading.questions, ...l.writing, ...l.quiz, ...l.assessment];
    for (const q of questions) {
      if (allQ.has(q.id)) err(q.id, 'duplicate question id');
      allQ.add(q.id);
      validateQuestion(q, err);
    }
    for (const q of l.listening) if (blank(q.audioText)) err(q.id, 'listening question needs audioText');
    if (l.completion.assessmentPassPct < 60 || l.completion.assessmentPassPct > 100) err(l.id, 'assessmentPassPct must be 60-100');
  }
  return out;
}
