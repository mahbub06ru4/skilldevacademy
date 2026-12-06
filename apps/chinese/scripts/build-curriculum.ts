// Expands content/curriculum/curriculum-plan.mjs into content/curriculum/curriculum.json.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { CurriculumAssessment, CurriculumDay, CurriculumPlan, Skill } from '@skilldev/core';
import * as plan from '../content/curriculum/curriculum-plan.mjs';

const SK: Record<string, Skill> = { P: 'pronunciation', L: 'listening', S: 'speaking', R: 'reading', W: 'writing', H: 'characters', V: 'vocabulary', G: 'grammar' };
const skills = (codes: string): Skill[] => [...codes].map((c) => SK[c]);
const dayId = (n: number) => `mm180-d${String(n).padStart(3, '0')}`;

export function buildCurriculum(): CurriculumPlan {
  const days: CurriculumDay[] = [];
  const assessments: CurriculumAssessment[] = [];
  const push = (d: Omit<CurriculumDay, 'id' | 'day' | 'prerequisiteIds' | 'revisesDayId' | 'assessmentIds'>) => {
    const n = days.length + 1;
    const prev = n > 1 ? dayId(n - 1) : null;
    days.push({ ...d, id: dayId(n), day: n, prerequisiteIds: prev ? [prev] : [], revisesDayId: prev, assessmentIds: [] });
    return days[days.length - 1];
  };

  const weeks = plan.weeks.map((w, i) => {
    const number = i + 1, month = Math.floor(i / 4) + 1;
    const dayIds: string[] = [];
    const learnSkills = new Set<Skill>();
    w.days.forEach(([title, sk, obj], k) => {
      skills(sk).forEach((s) => learnSkills.add(s));
      dayIds.push(push({ month, week: number, dayInWeek: k + 1, kind: 'lesson', title, objectives: [obj], skills: skills(sk), minutes: 75 }).id);
    });
    dayIds.push(push({ month, week: number, dayInWeek: 6, kind: 'revision', title: `Revision and integrated practice: ${w.title}`,
      objectives: w.outcomes, skills: skills('LSRW'), minutes: 60 }).id);
    const monthEnd = number % 4 === 0;
    const a = push({ month, week: number, dayInWeek: 7, kind: 'assessment',
      title: `${monthEnd ? 'Weekly and monthly assessment' : 'Weekly assessment'}: ${w.title}`,
      objectives: ['Demonstrate the week’s outcomes in the assessment.', ...(monthEnd ? [`Demonstrate the Month ${month} outcomes in the cumulative monthly examination.`] : [])],
      skills: [...learnSkills], minutes: 90 });
    dayIds.push(a.id);
    const wid = `asm-w${String(number).padStart(2, '0')}`;
    assessments.push({ id: wid, kind: 'weekly', title: `Weekly assessment ${number}`, dayId: a.id, coversFromDay: a.day - 6, coversToDay: a.day, cumulative: false, skills: [...learnSkills] });
    a.assessmentIds.push(wid);
    if (monthEnd) {
      const mid = `asm-m${month}`;
      assessments.push({ id: mid, kind: 'monthly', title: `Monthly examination ${month} (cumulative)`, dayId: a.id, coversFromDay: 1, coversToDay: a.day, cumulative: true, skills: skills('LRVGHW') });
      a.assessmentIds.push(mid);
    }
    return { id: `w${String(number).padStart(2, '0')}`, number, monthId: `m${month}`, title: w.title, titleBn: w.titleBn, outcomes: w.outcomes, dayIds };
  });

  const finalIds = plan.finalPeriod.days.map(([title, sk, obj, kind]) =>
    push({ month: 6, week: null, dayInWeek: null, kind: kind as CurriculumDay['kind'], title, objectives: [obj], skills: skills(sk), minutes: kind === 'consolidation' ? 75 : 90 }));
  const addAsm = (idx: number, id: string, kind: CurriculumAssessment['kind'], title: string, sk: string) => {
    const d = finalIds[idx];
    assessments.push({ id, kind, title, dayId: d.id, coversFromDay: 1, coversToDay: d.day, cumulative: true, skills: skills(sk) });
    d.assessmentIds.push(id);
  };
  addAsm(7, 'asm-mock-1', 'mock', 'Mock examination 1 (unofficial, HSK-style)', 'LRWG');
  addAsm(9, 'asm-mock-2', 'mock', 'Mock examination 2 (unofficial, HSK-style)', 'LRWG');
  addAsm(10, 'asm-final', 'final', 'Final comprehensive examination', 'LRWGVH');

  return {
    meta: {
      course: 'Mandarin Mastery 180', totalDays: days.length, reviewStatus: 'needs-review', references: plan.references,
      disclaimer: 'Independent course. Not an official HSK provider; no exam equivalence or accreditation is claimed. Practice papers are unofficial.',
    },
    months: plan.months.map((m, i) => ({ id: `m${i + 1}`, number: i + 1, ...m, weekIds: weeks.slice(i * 4, i * 4 + 4).map((w) => w.id) })),
    weeks,
    finalPeriod: { id: 'final', title: plan.finalPeriod.title, titleBn: plan.finalPeriod.titleBn, dayIds: finalIds.map((d) => d.id) },
    days, assessments,
  };
}

if (import.meta.filename === process.argv[1]) {
  const out = resolve(import.meta.dirname, '../content/curriculum/curriculum.json');
  writeFileSync(out, JSON.stringify(buildCurriculum(), null, 2) + '\n');
  console.log('Wrote', out);
}
