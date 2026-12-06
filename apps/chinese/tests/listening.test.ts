import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { checkAnswer } from '@skilldev/core';
import { buildDialogues } from '../scripts/build-dialogues';
import { buildAudioPlan, toCsv } from '../scripts/audio-plan';
import { validateDialogues } from '../scripts/validate/zh';
import { loadContent } from '../scripts/validate/index';
import { syllableChars } from '@/features/listening/data';
import type { Dialogue } from '@/features/listening/types';
import type { PinyinData } from '@/features/pinyin/types';

const root = resolve(import.meta.dirname, '..');
const dialogues = JSON.parse(readFileSync(resolve(root, 'content/listening/dialogues.json'), 'utf8')) as Dialogue[];
const pinyin = JSON.parse(readFileSync(resolve(root, 'content/pinyin/pinyin.json'), 'utf8')) as PinyinData;
const none = new Set<string>();

describe('dialogues dataset', () => {
  it('generated JSON is in sync with its source', () => expect(dialogues).toEqual(buildDialogues()));
  it('has 3 dialogues that pass validation (only missing-audio warnings)', () => {
    expect(dialogues).toHaveLength(3);
    const issues = validateDialogues(dialogues, pinyin, none);
    expect(issues.filter((i) => i.severity === 'error')).toEqual([]);
    expect(issues.every((i) => /no recorded audio/.test(i.message))).toBe(true);
  });
  it('every question key is accepted and every wrong option is rejected', () => {
    for (const d of dialogues) for (const q of d.questions) {
      expect(checkAnswer(q, q.answer[0], (s) => s)).toBe(true);
      for (const o of q.options!.filter((x) => x !== q.answer[0])) expect(checkAnswer(q, o, (s) => s)).toBe(false);
    }
  });
  it('validator catches bad Pinyin, an unlisted audio id, one speaker, and wrong skill', () => {
    const bad = structuredClone(dialogues);
    bad[0].lines[0].reading = 'Ni3 hao3!';
    bad[0].lines[1].audioId = 'nope';
    bad[1].lines.forEach((l) => (l.speaker = 'A'));
    bad[2].questions[0].skill = 'grammar';
    const m = validateDialogues(bad, pinyin, none).filter((i) => i.severity === 'error').map((i) => i.message).join('\n');
    expect(m).toMatch(/bad Pinyin/); expect(m).toMatch(/audio not in manifest/); expect(m).toMatch(/two speakers/); expect(m).toMatch(/skill "listening"/);
  });
  it('splits a line into one character per syllable, ignoring punctuation', () => {
    expect(syllableChars('你好！你好吗？')).toEqual(['你', '好', '你', '好', '吗']);
  });
});

describe('audio plan', () => {
  it('lists every vocabulary word, example, dialogue line and grammar example exactly once with unique ids', () => {
    const rows = buildAudioPlan();
    const ids = rows.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    const { vocab } = loadContent();
    expect(rows.filter((r) => r.kind === 'word')).toHaveLength(vocab.length);
    expect(rows.filter((r) => r.kind === 'dialogue line')).toHaveLength(dialogues.reduce((n, d) => n + d.lines.length, 0));
    expect(rows.every((r) => !r.hasAudio)).toBe(true); // honest: nothing recorded yet
    expect(toCsv(rows).split('\n')[0]).toBe('id,file,text,reading,kind,source,recorded');
  });
});
