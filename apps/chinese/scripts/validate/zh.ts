// Mandarin-specific content checks layered on the generic validator.
import { validateQuestion, type Issue, type Lesson, type Question, type VocabItem } from '@skilldev/core';
import { countHan, normalizeAnswer, stripTones, syllableTone } from '../../src/lib/pinyin';
import { decompose, validSyllables } from '../../src/features/pinyin/syllables';
import type { Ex, PinyinData } from '../../src/features/pinyin/types';

const PINYIN_CHARS = /^[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüê\s'’,.!?;:\-–·]+$/i;
const BANGLA = /[ঀ-৿]/;
const HAN = /[一-鿿]/;
const NUMERIC_TONE = /[a-z][1-5](\s|$)/i;

export function validateChinese(vocab: VocabItem[], lessons: Lesson[]): Issue[] {
  const out: Issue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });

  const pinyin = (where: string, s: string) => {
    if (!PINYIN_CHARS.test(s)) err(where, `Pinyin contains unexpected characters: "${s}"`);
    if (NUMERIC_TONE.test(s)) err(where, `Pinyin must use tone marks, not digits: "${s}"`);
  };

  for (const v of vocab) {
    if (!HAN.test(v.text)) err(v.id, 'text must contain Chinese characters');
    if (/[^一-鿿]/.test(v.text)) err(v.id, 'vocabulary text must contain only Chinese characters');
    pinyin(v.id, v.reading);
    if (!BANGLA.test(v.bn)) err(v.id, 'Bangla meaning must be in Bangla script');
    if (!BANGLA.test(v.bnPron)) err(v.id, 'Bangla pronunciation must be in Bangla script');
    if (!BANGLA.test(v.example.bn)) err(v.id, 'example Bangla translation must be in Bangla script');
    if (!HAN.test(v.example.text)) err(v.id, 'example must contain Chinese characters');
    pinyin(`${v.id}/example`, v.example.reading);
    if (!v.example.text.includes(v.text)) err(v.id, `example sentence does not contain the word ${v.text}`);

    const tones = v.extra?.tones as number[] | undefined;
    const syllables = v.reading.trim().split(/\s+/);
    if (!tones) err(v.id, 'missing extra.tones');
    else {
      if (syllables.length !== countHan(v.text)) err(v.id, 'Pinyin must have one space-separated syllable per character');
      if (tones.length !== syllables.length) err(v.id, 'tones length differs from syllable count');
      syllables.forEach((s, i) => { if (tones[i] !== syllableTone(s)) err(v.id, `tone ${tones[i]} does not match marks on "${s}"`); });
    }
  }

  const sentenceBlocks = (l: Lesson) => [
    ...l.examples.map((e) => ({ where: `${l.id}/${e.id}`, text: e.text, reading: e.reading, bn: e.bn, needsHan: true })),
    ...l.speaking.map((s) => ({ where: `${l.id}/${s.id}`, text: s.target, reading: s.reading, bn: s.bn, needsHan: false })),
    { where: `${l.id}/reading`, text: l.reading.passage.text, reading: l.reading.passage.reading, bn: l.reading.passage.bn, needsHan: true },
  ];
  for (const l of lessons) {
    for (const b of sentenceBlocks(l)) {
      if (b.needsHan && !HAN.test(b.text)) err(b.where, 'must contain Chinese characters');
      pinyin(b.where, b.reading);
      if (!BANGLA.test(b.bn)) err(b.where, 'Bangla translation must be in Bangla script');
    }
    for (const c of l.characters) pinyin(`${l.id}/char ${c.text}`, c.reading);
    for (const q of [...l.listening, ...l.reading.questions, ...l.writing, ...l.quiz, ...l.assessment]) {
      if (!BANGLA.test(q.prompt.bn) || !BANGLA.test(q.explanation.bn)) err(q.id, 'Bangla prompt/explanation must be in Bangla script');
    }
  }
  return out;
}


const biOk = (b: { en: string; bn: string } | undefined) => !!b && b.en.trim() !== '' && BANGLA.test(b.bn);

/** Validates the Pinyin Learning Centre dataset. */
export function validatePinyinData(d: PinyinData): Issue[] {
  const out: Issue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });
  const syl = validSyllables(d);

  const checkEx = (where: string, e: Ex, opts: { startsWith?: string; endsWith?: string[]; tone?: number } = {}) => {
    const parts = e.reading.trim().split(/\s+/);
    if (!HAN.test(e.text) || /[^\u4e00-\u9fff]/.test(e.text)) err(where, `text must be Chinese characters only: ${e.text}`);
    if (parts.length !== countHan(e.text)) err(where, `${e.text}: one space-separated syllable per character required`);
    if (!PINYIN_CHARS.test(e.reading) || NUMERIC_TONE.test(e.reading)) err(where, `${e.text}: Pinyin must use tone marks`);
    if (!e.en.trim() || !BANGLA.test(e.bn)) err(where, `${e.text}: needs English and Bangla meaning`);
    const base = stripTones(parts[parts.length - 1]).toLowerCase();
    const first = stripTones(parts[0]).toLowerCase();
    if (opts.startsWith !== undefined && !first.startsWith(opts.startsWith)) err(where, `${e.reading} does not start with ${opts.startsWith}`);
    if (opts.endsWith && !opts.endsWith.some((f) => base.endsWith(f))) err(where, `${e.reading} does not end with ${opts.endsWith.join(' or ')}`);
    if (opts.tone && parts.length === 1 && syllableTone(parts[0]) !== opts.tone) err(where, `${e.reading} is not tone ${opts.tone}`);
    for (const p of parts) if (parts.length === 1 && !syl.has(stripTones(p).toLowerCase())) err(where, `syllable ${p} is not in the syllable table`);
  };

  if (d.initials.length !== 21 || new Set(d.initials.map((i) => i.letter)).size !== 21) err('initials', 'expected 21 unique initials');
  const igroups = new Set(d.initialGroups.map((g) => g.id));
  for (const i of d.initials) {
    if (!igroups.has(i.group)) err(`initial ${i.letter}`, `unknown group ${i.group}`);
    if (!i.ipa) err(`initial ${i.letter}`, 'missing IPA');
    checkEx(`initial ${i.letter}`, i.example, { startsWith: i.letter });
  }
  for (const g of [...d.initialGroups, ...d.finalGroups]) if (!biOk(g.name) || !biOk(g.description)) err(g.id, 'group needs English and Bangla text');
  if (!biOk(d.ywNote)) err('ywNote', 'needs English and Bangla text');

  const fgroups = new Set(d.finalGroups.map((g) => g.id));
  const letters = d.finals.map((f) => f.letters);
  if (new Set(letters).size !== letters.length) err('finals', 'duplicate finals');
  for (const f of d.finals) {
    if (!fgroups.has(f.group)) err(`final ${f.letters}`, `unknown group ${f.group}`);
    if (!(f.letters in d.zeroInitial) && f.letters !== 'ong') err(`final ${f.letters}`, 'missing zero-initial spelling (only ong never stands alone)');
    checkEx(`final ${f.letters}`, f.example, { endsWith: [f.letters, f.letters.replace('ü', 'u'), d.zeroInitial[f.letters] ?? f.letters] });
  }

  // every listed syllable must decompose into a known initial + final (and re-spell identically)
  for (const s of syl) {
    const dec = decompose(d, s);
    if (!dec) err(`syllable ${s}`, 'does not decompose into a known initial and final');
  }
  for (const i of d.initials) if (!d.syllables[i.letter]) err(`initial ${i.letter}`, 'no syllables listed');

  for (const t of d.toneSets) {
    t.items.forEach((e, k) => { checkEx(`toneSet ${t.syllable}`, e, { tone: k + 1 }); if (stripTones(e.reading) !== t.syllable) err(`toneSet ${t.syllable}`, `${e.reading} is not the syllable ${t.syllable}`); });
    if (t.items.length !== 4) err(`toneSet ${t.syllable}`, 'needs exactly four items');
  }
  for (const p of d.minimalPairs) {
    checkEx(p.id, p.a); checkEx(p.id, p.b);
    if (p.a.reading === p.b.reading) err(p.id, 'pair members are identical');
    if (!biOk(p.contrast)) err(p.id, 'contrast needs English and Bangla text');
  }
  const combos = new Set(d.toneCombos.map((c) => `${c.first}${c.second}`));
  for (const a of [1, 2, 3, 4]) for (const b of [1, 2, 3, 4]) if (!combos.has(`${a}${b}`)) err('toneCombos', `missing combination ${a}+${b}`);
  for (const c of d.toneCombos) {
    const [x, y] = c.example.reading.split(' ');
    if (syllableTone(x) !== c.first || syllableTone(y) !== c.second) err('toneCombos', `${c.example.text} does not match tones ${c.first}+${c.second}`);
    checkEx('toneCombos', c.example);
  }
  for (const n of d.neutral.afterTone) {
    const [x, y] = n.example.reading.split(' ');
    if (syllableTone(x) !== n.after || syllableTone(y) !== 5) err('neutral', `${n.example.text} is not tone ${n.after} + neutral`);
  }
  if (d.neutral.afterTone.length !== 4) err('neutral', 'needs examples after each of the four tones');
  for (const t of d.tones) if (!t.points.length || !biOk(t.description)) err(`tone ${t.tone}`, 'needs contour points and a description');
  for (const s of d.sandhi) {
    if (!biOk(s.title) || !biOk(s.rule)) err(s.id, 'needs English and Bangla text');
    for (const e of s.examples) { checkEx(s.id, e); if (!e.spoken) err(s.id, `${e.text} needs a spoken form`); }
  }
  for (const m of d.mistakes) if (!biOk(m.text)) err(m.id, 'needs English and Bangla text');
  return out;
}

// ---- Hanzi dataset ----
type StrokeFile = { strokes: string[]; medians: [number, number][][] } | null;
export function validateHanzi(
  data: { characters: { char: string; pinyin: string; strokeCount: number; en: string; bn: string; verification: string; components: [string, string, string][] }[]; strokeTypes: { char: string; stroke: number; zh: string }[]; orderRules: { char: string }[] },
  vocab: VocabItem[],
  strokeFile: (c: string) => StrokeFile,
  hasLicence: boolean,
): Issue[] {
  const out: Issue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });
  if (!hasLicence) err('hanzi', 'ARPHICPL.TXT licence file missing next to the stroke data');
  const seen = new Set<string>();
  for (const c of data.characters) {
    const w = `hanzi:${c.char}`;
    if (seen.has(c.char)) err(w, 'duplicate character');
    seen.add(c.char);
    if ([...c.char].length !== 1 || !HAN.test(c.char)) err(w, 'must be a single Chinese character');
    if (!BANGLA.test(c.bn)) err(w, 'Bangla meaning must be in Bangla script');
    if (!c.en.trim()) err(w, 'missing English meaning');
    if (!PINYIN_CHARS.test(c.pinyin) || syllableTone(c.pinyin) === 0 && c.pinyin !== 'de') err(w, `Pinyin needs a tone mark: "${c.pinyin}"`);
    const sf = strokeFile(c.char);
    if (!sf) { err(w, 'no stroke data file'); continue; }
    if (sf.strokes.length !== sf.medians.length) err(w, 'stroke and median counts differ in data');
    if (sf.strokes.length !== c.strokeCount) err(w, `authored stroke count ${c.strokeCount} != dataset ${sf.strokes.length}`);
    if (c.verification === 'verified') err(w, 'content must stay needs-review until an expert signs off');
    for (const [comp] of c.components) if (!comp.trim()) err(w, 'empty component');
  }
  // Single-character reading must agree with the course vocabulary where the character appears.
  for (const v of vocab) {
    const syl = v.reading.split(/\s+/);
    [...v.text].forEach((ch, i) => {
      const c = data.characters.find((x) => x.char === ch);
      if (!c || syl.length !== [...v.text].length) return;
      if (stripTones(syl[i]) !== stripTones(c.pinyin)) err(`hanzi:${ch}`, `reading "${c.pinyin}" disagrees with ${v.id} (${v.text}: ${v.reading})`);
      else if (i === 0 && syl[i] !== c.pinyin) err(`hanzi:${ch}`, `tone differs from ${v.id} (${v.text}: ${v.reading})`);
    });
  }
  for (const s of data.strokeTypes) {
    const sf = strokeFile(s.char);
    if (!sf || s.stroke >= sf.strokes.length) err(`strokeType:${s.zh}`, `example stroke ${s.char}[${s.stroke}] not in data`);
  }
  for (const r of data.orderRules) if (!strokeFile(r.char)) err(`orderRule:${r.char}`, 'no stroke data');
  // Every course character in vocabulary is flagged as info so gaps are visible.
  const have = new Set(data.characters.map((c) => c.char));
  const missing = new Set<string>();
  for (const v of vocab) for (const ch of v.text) if (!have.has(ch)) missing.add(ch);
  if (missing.size) out.push({ severity: 'warning', where: 'hanzi', message: `vocabulary characters without stroke data: ${[...missing].join(' ')}` });
  return out;
}

// ---- Grammar topics ----
/** True if `reading` (toneless, letters only) can be split into exactly `n` known syllables. */
export function segmentable(reading: string, n: number, known: Set<string>): boolean {
  const s = stripTones(reading).toLowerCase().replace(/[^a-züv]/g, '').replace(/ü/g, 'v');
  const k = new Set([...known].map((x) => x.replace(/ü/g, 'v')));
  const memo = new Map<string, boolean>();
  const go = (i: number, left: number): boolean => {
    if (i === s.length) return left === 0;
    if (left === 0) return false;
    const key = `${i}:${left}`;
    if (memo.has(key)) return memo.get(key)!;
    let ok = false;
    for (let len = 1; len <= 6 && i + len <= s.length && !ok; len++) if (k.has(s.slice(i, i + len)) && go(i + len, left - 1)) ok = true;
    memo.set(key, ok);
    return ok;
  };
  return go(0, n);
}

export function validateGrammar(
  topics: { id: string; title: { en: string; bn: string }; definition: { en: string; bn: string }; purpose: { en: string; bn: string }; structure: string; rules: { en: string; bn: string }[]; exceptions: { en: string; bn: string }[]; examples: { text: string; reading: string; en: string; bn: string }[]; incorrect: { text: string; correct: string; correctReading: string; why: { en: string; bn: string } }[]; mistakes: { en: string; bn: string }[]; exercises: Question[]; verification: string }[],
  pinyin: PinyinData,
): Issue[] {
  const out: Issue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });
  const known = validSyllables(pinyin);
  const bi = (where: string, label: string, b?: { en: string; bn: string }) => {
    if (!b || !b.en?.trim() || !b.bn?.trim()) err(where, `${label}: English and Bangla required`);
    else if (!BANGLA.test(b.bn)) err(where, `${label}: Bangla must be in Bangla script`);
  };
  const sentence = (where: string, text: string, reading: string) => {
    if (!HAN.test(text)) err(where, 'sentence has no Chinese characters');
    if (NUMERIC_TONE.test(reading) || !PINYIN_CHARS.test(reading)) err(where, `bad Pinyin "${reading}"`);
    else if (!segmentable(reading, countHan(text), known)) err(where, `Pinyin "${reading}" does not split into ${countHan(text)} known syllables for "${text}"`);
  };
  const ids = new Set<string>(), qids = new Set<string>();
  for (const t of topics) {
    if (ids.has(t.id)) err(t.id, 'duplicate topic id');
    ids.add(t.id);
    bi(t.id, 'title', t.title); bi(t.id, 'definition', t.definition); bi(t.id, 'purpose', t.purpose);
    if (!t.structure.trim()) err(t.id, 'missing structure');
    if (t.rules.length < 2) err(t.id, 'needs at least 2 rules');
    if (t.exceptions.length < 1) err(t.id, 'needs at least 1 exception/limit');
    if (t.mistakes.length < 1) err(t.id, 'needs common mistakes');
    t.rules.forEach((r, i) => bi(t.id, `rule ${i + 1}`, r)); t.exceptions.forEach((r, i) => bi(t.id, `exception ${i + 1}`, r)); t.mistakes.forEach((r, i) => bi(t.id, `mistake ${i + 1}`, r));
    if (t.examples.length < 3) err(t.id, 'needs at least 3 positive examples');
    if (t.incorrect.length < 1) err(t.id, 'needs at least 1 negative example');
    if (t.exercises.length < 3) err(t.id, 'needs at least 3 exercises');
    if (t.verification === 'verified') err(t.id, 'must stay needs-review until an expert signs off');
    t.examples.forEach((e, i) => {
      sentence(`${t.id}/ex${i + 1}`, e.text, e.reading);
      if (!e.en.trim() || !BANGLA.test(e.bn)) err(`${t.id}/ex${i + 1}`, 'translation needs English and Bangla script');
    });
    t.incorrect.forEach((e, i) => {
      const w = `${t.id}/bad${i + 1}`;
      sentence(w, e.correct, e.correctReading);
      if (e.text === e.correct) err(w, 'incorrect sentence equals the corrected one');
      bi(w, 'why', e.why);
    });
    for (const q of t.exercises) {
      if (qids.has(q.id)) err(q.id, 'duplicate question id');
      qids.add(q.id);
      validateQuestion(q, err);
      if (q.skill !== 'grammar') err(q.id, 'grammar exercise must have skill "grammar"');
    }
  }
  return out;
}

// ---- Dialogues ----
type Bi2 = { en: string; bn: string };
export function validateDialogues(
  dialogues: { id: string; title: Bi2; situation: Bi2; lines: { id: string; speaker: string; text: string; reading: string; en: string; bn: string; audioId: string | null }[]; questions: Question[]; verification: string }[],
  pinyin: PinyinData,
  audioIds: Set<string>,
): Issue[] {
  const out: Issue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });
  const warn = (where: string, message: string) => out.push({ severity: 'warning', where, message });
  const known = validSyllables(pinyin);
  const ids = new Set<string>();
  for (const d of dialogues) {
    if (ids.has(d.id)) err(d.id, 'duplicate dialogue id');
    ids.add(d.id);
    for (const [k, b] of [['title', d.title], ['situation', d.situation]] as const) if (!b.en.trim() || !BANGLA.test(b.bn)) err(d.id, `${k}: English and Bangla required`);
    if (d.lines.length < 3) err(d.id, 'dialogue needs at least 3 lines');
    if (new Set(d.lines.map((l) => l.speaker)).size < 2) err(d.id, 'dialogue needs two speakers');
    if (d.questions.length < 3) err(d.id, 'needs at least 3 comprehension questions');
    if (d.verification === 'verified') err(d.id, 'must stay needs-review until an expert signs off');
    for (const l of d.lines) {
      if (ids.has(l.id)) err(l.id, 'duplicate line id');
      ids.add(l.id);
      if (!HAN.test(l.text)) err(l.id, 'line has no Chinese');
      if (NUMERIC_TONE.test(l.reading) || !PINYIN_CHARS.test(l.reading)) err(l.id, `bad Pinyin "${l.reading}"`);
      else if (!segmentable(l.reading, countHan(l.text), known)) err(l.id, `Pinyin "${l.reading}" does not split into ${countHan(l.text)} known syllables for "${l.text}"`);
      if (!l.en.trim() || !BANGLA.test(l.bn)) err(l.id, 'translation needs English and Bangla script');
      if (l.audioId == null) warn(l.id, 'no recorded audio (browser synthetic voice fallback only)');
      else if (!audioIds.has(l.audioId)) err(l.id, `audio not in manifest: ${l.audioId}`);
    }
    for (const q of d.questions) {
      validateQuestion(q, err);
      if (q.skill !== 'listening') err(q.id, 'dialogue question must have skill "listening"');
      if (ids.has(q.id)) err(q.id, 'duplicate question id');
      ids.add(q.id);
    }
  }
  return out;
}

// ---- Exercise sets (cross-checked against the validated grammar data) ----
type GT = { examples: { text: string; reading: string }[]; incorrect: { text: string; correct: string }[] };
export function validateExercises(
  sets: { id: string; type: string; title: { en: string; bn: string }; instructions: { en: string; bn: string }; questions: Question[]; verification: string }[],
  grammar: GT[],
  pinyin: PinyinData,
): Issue[] {
  const out: Issue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });
  const known = validSyllables(pinyin);
  const norm = (s: string) => s.replace(/[\s，。！？、,.!?]/g, '');
  const examples = grammar.flatMap((g) => g.examples);
  const exText = new Map(examples.map((e) => [norm(e.text), e]));
  const bads = grammar.flatMap((g) => g.incorrect);
  const badTexts = new Set(bads.map((b) => norm(b.text)));
  const qids = new Set<string>();
  for (const s of sets) {
    for (const [k, b] of [['title', s.title], ['instructions', s.instructions]] as const) if (!b.en.trim() || !BANGLA.test(b.bn)) err(s.id, `${k}: English and Bangla required`);
    if (s.questions.length < 4) err(s.id, 'set needs at least 4 questions');
    if (s.verification === 'verified') err(s.id, 'must stay needs-review until an expert signs off');
    for (const q of s.questions) {
      if (qids.has(q.id)) err(q.id, 'duplicate question id');
      qids.add(q.id);
      validateQuestion(q, err);
      if (s.type === 'translation') {
        const han = q.answer.find((a) => HAN.test(a)), py = q.answer.find((a) => !HAN.test(a));
        if (q.kind !== 'typed' || !han || !py) { err(q.id, 'translation needs typed answers in characters and Pinyin'); continue; }
        const ex = exText.get(norm(han));
        if (!ex) err(q.id, `answer "${han}" is not a sentence validated in the grammar data`);
        else if (normalizeAnswer(py) !== normalizeAnswer(ex.reading)) err(q.id, `Pinyin answer "${py}" differs from the validated reading "${ex.reading}"`);
        if (!segmentable(py, countHan(han), known)) err(q.id, `Pinyin answer does not match ${countHan(han)} characters`);
      } else if (s.type === 'fill-blank') {
        const sentence = /:\s*(\S*___\S*)$/.exec(q.prompt.en)?.[1];
        if (!sentence) { err(q.id, 'fill-blank prompt must end with the sentence containing ___'); continue; }
        const fill = (o: string) => norm(sentence.replace('___', o));
        if (!exText.has(fill(q.answer[0]))) err(q.id, `"${fill(q.answer[0])}" is not a sentence validated in the grammar data`);
        for (const o of q.options ?? []) if (o !== q.answer[0] && exText.has(fill(o))) err(q.id, `distractor "${o}" also gives a valid course sentence`);
      } else if (s.type === 'error-correction') {
        const hit = bads.find((b) => norm(b.correct) === norm(q.answer[0]));
        if (!hit) err(q.id, 'correct option is not a corrected sentence from the grammar data');
        else if (!(q.options ?? []).some((o) => norm(o) === norm(hit.text))) err(q.id, 'options should include the learner error from the grammar data');
        for (const o of q.options ?? []) if (norm(o) !== norm(q.answer[0]) && exText.has(norm(o))) err(q.id, `distractor "${o}" is a correct course sentence`);
        void badTexts;
      } else err(s.id, `unknown exercise type ${s.type}`);
    }
  }
  return out;
}
