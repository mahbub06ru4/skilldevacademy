import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { AnswerRecord, CurriculumPlan, Lesson } from '@skilldev/core';
import { DAILY, MIN_QUESTIONS, PASS_PCT, SKILL_ORDER, availability, buildBank, buildExam, pick, scoreExam, specsFromPlan } from '@/features/assess/engine';
import { loadContent } from '../scripts/validate/index';

const root = resolve(import.meta.dirname, '..');
const rd = (p: string) => JSON.parse(readFileSync(resolve(root, p), 'utf8'));
const { lessons, plan } = loadContent() as { lessons: Lesson[]; plan: CurriculumPlan };
const bank = buildBank(lessons, rd('content/grammar/grammar.json'), rd('content/listening/dialogues.json'), rd('content/exercises/exercises.json'));
const days = lessons.map((l) => l.day);
const specs = specsFromPlan(plan);
const right = (b: typeof bank): Record<string, AnswerRecord> => Object.fromEntries(b.map((x) => [x.q.id, { correct: true, response: x.q.answer[0] }]));

describe('question bank', () => {
  it('has unique ids and never includes lesson completion assessments', () => {
    const ids = bank.map((b) => b.q.id);
    expect(new Set(ids).size).toBe(ids.length);
    const gate = new Set(lessons.flatMap((l) => l.assessment.map((q) => q.id)));
    expect(ids.some((i) => gate.has(i))).toBe(false);
    expect(bank.length).toBeGreaterThan(50);
  });
});

describe('exam building', () => {
  it('is deterministic for a seed, varies across seeds, and balances skills', () => {
    const a = pick(bank, 10, 1).map((x) => x.q.id), b = pick(bank, 10, 1).map((x) => x.q.id), c = pick(bank, 10, 2).map((x) => x.q.id);
    expect(a).toEqual(b); expect(a).not.toEqual(c);
    expect(new Set(pick(bank, 10, 1).map((x) => x.q.skill)).size).toBeGreaterThanOrEqual(3);
    expect(new Set(a).size).toBe(10);
  });
  it('daily quiz has 10 questions', () => expect(buildExam(DAILY, bank, days, 5)).toHaveLength(10));
  it('only Week 1 and Month 1 are available now; later ranges honestly are not', () => {
    const w = specs.weekly.map((s) => availability(s, bank, days));
    expect(w[0].available).toBe(true);
    expect(w[0].daysCovered).toEqual([1, 2, 3]);
    expect(w.slice(1).every((x) => !x.available)).toBe(true);
    expect(w[1].reason).toMatch(/not written/);
    expect(availability(specs.monthly[1], bank, days).reason).toMatch(/Days 29/);
    expect(buildExam(specs.weekly[1], bank, days, 1)).toEqual([]);
    expect(specs.monthly.map((s) => availability(s, bank, days).available)).toEqual([true, false, false, false, false, false]);
  });
  it('weekly exams only draw lesson questions from their own day range', () => {
    const e = buildExam(specs.weekly[0], bank, days, 3);
    expect(e.length).toBeGreaterThanOrEqual(MIN_QUESTIONS);
    expect(e.every((x) => x.source.kind === 'lesson' && x.source.day! >= 1 && x.source.day! <= 7)).toBe(true);
  });
  it('mock exams are ordered listening -> reading -> rest, timed, and labelled unofficial', () => {
    expect(specs.mock.length).toBeGreaterThanOrEqual(3);
    expect(specs.mock.filter((s) => s.kind === 'mock').every((s) => /unofficial/i.test(s.title))).toBe(true);
    const e = buildExam(specs.mock[0], bank, days, 4);
    const skills = e.map((x) => x.q.skill);
    const order = SKILL_ORDER;
    expect(skills.map((s) => order.indexOf(s))).toEqual([...skills.map((s) => order.indexOf(s))].sort((a, b) => a - b));
    expect(specs.mock[0].timeMin).toBe(30);
  });
});

describe('scoring', () => {
  const exam = buildExam(specs.weekly[0], bank, days, 3);
  it('all correct = 100% and passes', () => {
    const r = scoreExam(exam, right(exam));
    expect(r).toMatchObject({ score: exam.length, max: exam.length, pct: 100, passed: true, unanswered: 0 });
    expect(r.recommendations).toEqual([]);
  });
  it('nothing answered = 0, all unanswered, fails; recommendations list sources', () => {
    const r = scoreExam(exam, {});
    expect(r).toMatchObject({ score: 0, pct: 0, passed: false, unanswered: exam.length });
    expect(r.recommendations.reduce((n, x) => n + x.count, 0)).toBe(exam.length);
  });
  it('pass mark boundary is exactly 70%', () => {
    const ten = pick(bank, 10, 9);
    const mk = (n: number) => Object.fromEntries(ten.slice(0, n).map((x) => [x.q.id, { correct: true, response: '' }]));
    expect(scoreExam(ten, mk(7))).toMatchObject({ pct: 70, passed: true });
    expect(scoreExam(ten, mk(6))).toMatchObject({ pct: 60, passed: false });
    expect(PASS_PCT).toBe(70);
  });
  it('per-skill totals add up to the whole', () => {
    const r = scoreExam(exam, right(exam.slice(0, 3)));
    const tot = Object.values(r.bySkill).reduce((a, [c, t]) => [a[0] + c, a[1] + t], [0, 0]);
    expect(tot).toEqual([3, exam.length]);
  });
});
