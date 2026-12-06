import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateCurriculum, type CurriculumPlan } from '@skilldev/core';
import { buildCurriculum } from '../scripts/build-curriculum';

const json = JSON.parse(readFileSync(resolve(__dirname, '../content/curriculum/curriculum.json'), 'utf8')) as CurriculumPlan;
const clone = () => structuredClone(json);
const errors = (p: CurriculumPlan) => validateCurriculum(p).filter((i) => i.severity === 'error').map((i) => i.message);

describe('committed curriculum.json', () => {
  it('is in sync with the plan source (run npm run build:curriculum)', () => {
    expect(buildCurriculum()).toEqual(json);
  });
  it('passes validation with no errors', () => expect(errors(json)).toEqual([]));
  it('has the required shape: 6 months, 24 weeks, 180 days, 24+6+1 assessments, 2 mocks', () => {
    expect([json.months.length, json.weeks.length, json.days.length]).toEqual([6, 24, 180]);
    const n = (k: string) => json.assessments.filter((a) => a.kind === k).length;
    expect([n('weekly'), n('monthly'), n('final'), n('mock')]).toEqual([24, 6, 1, 2]);
  });
  it('keeps every day within 60-90 minutes and chains prerequisites sequentially', () => {
    json.days.forEach((d, i) => {
      expect(d.minutes).toBeGreaterThanOrEqual(60);
      expect(d.minutes).toBeLessThanOrEqual(90);
      expect(d.prerequisiteIds).toEqual(i ? [json.days[i - 1].id] : []);
    });
  });
  it('does not assert any HSK level mapping', () => {
    expect(JSON.stringify(json)).not.toMatch(/HSK ?(level ?)?[1-9]\b(?!\.\d)/);
  });
});

describe('validateCurriculum catches defects', () => {
  it('missing day, broken prerequisite, bad minutes, duplicate title', () => {
    const p = clone();
    p.days[5].prerequisiteIds = ['mm180-d001'];
    p.days[6].minutes = 120;
    p.days[8].title = p.days[9].title;
    p.days.pop();
    const m = errors(p);
    expect(m).toContain('expected 180 days, found 179');
    expect(m).toContain('prerequisite must be exactly the previous day (none for day 1)');
    expect(m.some((x) => x.includes('outside 60-90'))).toBe(true);
    expect(m.some((x) => x.startsWith('duplicate day title'))).toBe(true);
  });
  it('uncovered required topic, missing Bangla, too few outcomes', () => {
    const p = clone();
    p.months[0].requiredTopics.push({ label: 'tone sandhi of 半', match: 'zzz-not-present' });
    p.weeks[3].titleBn = '';
    p.months[2].outcomes = ['only one'];
    const m = errors(p);
    expect(m).toContain('required topic not covered: tone sandhi of 半');
    expect(m).toContain('missing Bangla title');
    expect(m).toContain('needs at least 3 measurable outcomes');
  });
  it('broken assessment references', () => {
    const p = clone();
    p.assessments[0].dayId = 'nope';
    p.assessments = p.assessments.filter((a) => a.id !== 'asm-final');
    const m = errors(p);
    expect(m).toContain('unknown day nope');
    expect(m).toContain('expected 1 final exam, found 0');
    expect(m.some((x) => x.startsWith('unknown assessment'))).toBe(true);
  });
  it('week/month mapping inconsistencies', () => {
    const p = clone();
    p.days[10].week = 9;
    expect(errors(p).some((x) => x.includes('inconsistent week/month mapping'))).toBe(true);
  });
});
