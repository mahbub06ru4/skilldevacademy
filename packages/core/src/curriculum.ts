// Curriculum map types and validator (language-agnostic). A "plan" describes WHAT is taught WHEN.
// Full lesson content (vocabulary, exercises, audio) is a separate dataset validated by validateContent.

export type Skill = 'pronunciation' | 'listening' | 'speaking' | 'reading' | 'writing' | 'characters' | 'vocabulary' | 'grammar';
export type DayKind = 'lesson' | 'revision' | 'assessment' | 'consolidation' | 'mock' | 'final';
export type ReviewStatus = 'needs-review' | 'reviewed';

export interface RequiredTopic { label: string; match: string } // regex (case-insensitive) that must hit a day title/objective

export interface CurriculumMonth {
  id: string; number: number; title: string; titleBn: string;
  outcomes: string[]; requiredTopics: RequiredTopic[]; weekIds: string[];
}
export interface CurriculumWeek {
  id: string; number: number; monthId: string; title: string; titleBn: string;
  outcomes: string[]; dayIds: string[];
}
export interface CurriculumDay {
  id: string; day: number; month: number; week: number | null; dayInWeek: number | null;
  kind: DayKind; title: string; objectives: string[]; skills: Skill[]; minutes: number;
  prerequisiteIds: string[]; revisesDayId: string | null; assessmentIds: string[];
}
export interface CurriculumAssessment {
  id: string; kind: 'weekly' | 'monthly' | 'mock' | 'final'; title: string; dayId: string;
  coversFromDay: number; coversToDay: number; cumulative: boolean; skills: Skill[];
}
export interface CurriculumReference { id: string; name: string; status: 'to-verify' | 'verified'; note: string }
export interface CurriculumPlan {
  meta: { course: string; totalDays: number; disclaimer: string; reviewStatus: ReviewStatus; references: CurriculumReference[] };
  months: CurriculumMonth[]; weeks: CurriculumWeek[];
  finalPeriod: { id: string; title: string; titleBn: string; dayIds: string[] };
  days: CurriculumDay[]; assessments: CurriculumAssessment[];
}

export interface CurriculumIssue { severity: 'error' | 'warning'; where: string; message: string }

const blank = (s: unknown) => typeof s !== 'string' || s.trim() === '';

export function validateCurriculum(p: CurriculumPlan): CurriculumIssue[] {
  const out: CurriculumIssue[] = [];
  const err = (where: string, message: string) => out.push({ severity: 'error', where, message });
  const warn = (where: string, message: string) => out.push({ severity: 'warning', where, message });

  if (p.days.length !== p.meta.totalDays || p.meta.totalDays !== 180) err('curriculum', `expected 180 days, found ${p.days.length}`);
  if (p.months.length !== 6) err('curriculum', `expected 6 months, found ${p.months.length}`);
  if (p.weeks.length !== 24) err('curriculum', `expected 24 weeks, found ${p.weeks.length}`);
  if (p.meta.references.some((r) => r.status === 'to-verify')) warn('meta', 'some official references are still marked to-verify');
  if (p.meta.reviewStatus === 'needs-review') warn('meta', 'curriculum plan is flagged for human review');

  const dayById = new Map<string, CurriculumDay>();
  const titles = new Map<string, string>();
  p.days.forEach((d, i) => {
    if (dayById.has(d.id)) err(d.id, 'duplicate day id');
    dayById.set(d.id, d);
    if (d.day !== i + 1) err(d.id, `days must be sequential: expected ${i + 1}, found ${d.day}`);
    if (blank(d.title)) err(d.id, 'missing title');
    if (d.objectives.length === 0 || d.objectives.some(blank)) err(d.id, 'missing objectives');
    if (d.skills.length === 0) err(d.id, 'missing skills');
    if (d.minutes < 60 || d.minutes > 90) err(d.id, `study time ${d.minutes} min outside 60-90`);
    const prev = titles.get(d.title);
    if (prev) err(d.id, `duplicate day title (also ${prev})`);
    titles.set(d.title, d.id);
    if (i === 0 ? d.prerequisiteIds.length > 0 : !(d.prerequisiteIds.length === 1 && d.prerequisiteIds[0] === p.days[i - 1].id)) {
      err(d.id, 'prerequisite must be exactly the previous day (none for day 1)');
    }
    if (d.revisesDayId !== (i === 0 ? null : p.days[i - 1].id)) err(d.id, 'revisesDayId must be the previous day');
  });

  const weekIds = new Set<string>();
  const monthById = new Map(p.months.map((m) => [m.id, m]));
  p.weeks.forEach((w, i) => {
    if (weekIds.has(w.id)) err(w.id, 'duplicate week id');
    weekIds.add(w.id);
    if (w.number !== i + 1) err(w.id, 'weeks must be sequential');
    if (!monthById.has(w.monthId)) err(w.id, `unknown month ${w.monthId}`);
    if (w.outcomes.length < 2) err(w.id, 'needs at least 2 measurable outcomes');
    if (blank(w.titleBn)) err(w.id, 'missing Bangla title');
    if (w.dayIds.length !== 7) err(w.id, `expected 7 days, found ${w.dayIds.length}`);
    w.dayIds.forEach((id, k) => {
      const d = dayById.get(id);
      if (!d) return err(w.id, `unknown day ${id}`);
      if (d.week !== w.number || d.dayInWeek !== k + 1 || d.month !== Number(w.monthId.slice(1))) err(d.id, `inconsistent week/month mapping (${w.id})`);
    });
  });

  p.months.forEach((m, i) => {
    if (m.number !== i + 1) err(m.id, 'months must be sequential');
    if (m.weekIds.length !== 4 || m.weekIds.some((id) => !weekIds.has(id))) err(m.id, 'each month needs 4 valid weeks');
    if (m.outcomes.length < 3) err(m.id, 'needs at least 3 measurable outcomes');
    if (blank(m.titleBn)) err(m.id, 'missing Bangla title');
    const text = m.weekIds.flatMap((wid) => p.weeks.find((w) => w.id === wid)?.dayIds ?? [])
      .map((id) => dayById.get(id)).filter(Boolean)
      .map((d) => `${d!.title} ${d!.objectives.join(' ')}`).join('\n');
    for (const t of m.requiredTopics) if (!new RegExp(t.match, 'i').test(text)) err(m.id, `required topic not covered: ${t.label}`);
  });

  const fp = p.finalPeriod;
  if (fp.dayIds.length !== 12) err(fp.id, `final period must have 12 days, found ${fp.dayIds.length}`);
  fp.dayIds.forEach((id, k) => { if (dayById.get(id)?.day !== 169 + k) err(fp.id, `final period day ${id} is out of position`); });

  const asmIds = new Set<string>();
  const count = { weekly: 0, monthly: 0, mock: 0, final: 0 };
  for (const a of p.assessments) {
    if (asmIds.has(a.id)) err(a.id, 'duplicate assessment id');
    asmIds.add(a.id);
    count[a.kind]++;
    const d = dayById.get(a.dayId);
    if (!d) { err(a.id, `unknown day ${a.dayId}`); continue; }
    if (!d.assessmentIds.includes(a.id)) err(a.id, 'day does not reference this assessment');
    if (a.coversFromDay < 1 || a.coversToDay > d.day || a.coversFromDay > a.coversToDay) err(a.id, 'invalid coverage range');
    if (a.skills.length === 0) err(a.id, 'missing skills');
  }
  if (count.weekly !== 24) err('assessments', `expected 24 weekly, found ${count.weekly}`);
  if (count.monthly !== 6) err('assessments', `expected 6 monthly, found ${count.monthly}`);
  if (count.final !== 1) err('assessments', `expected 1 final exam, found ${count.final}`);
  if (count.mock < 2) err('assessments', 'expected at least 2 mock exams');
  for (const d of p.days) for (const id of d.assessmentIds) if (!asmIds.has(id)) err(d.id, `unknown assessment ${id}`);
  return out;
}
