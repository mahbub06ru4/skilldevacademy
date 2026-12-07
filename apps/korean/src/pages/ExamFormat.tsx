import { Card } from '@/components/ui/card';
import { EXAM_NOTICE, EXAM_PROFILES } from '@/data/exam-config';
import type { ExamProfile } from '@/types/content';

function Profile({ p }: { p: ExamProfile }) {
  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-semibold">{p.name}</h2>
      <p className="text-sm">{p.totalQuestions} questions · {p.totalMarks} marks · {p.totalMinutes} minutes</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{p.name} sections</caption>
          <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Section</th><th scope="col" className="pr-3">Questions</th><th scope="col" className="pr-3">Marks</th><th scope="col" className="pr-3">Minutes</th><th scope="col">Question types</th></tr></thead>
          <tbody>
            {p.sections.map((s) => (
              <tr key={s.id} className="border-b border-border/60 align-top"><th scope="row" className="py-1 pr-3 font-medium capitalize">{s.id}</th><td className="pr-3">{s.questions}</td><td className="pr-3">{s.marks}</td><td className="pr-3">{s.minutes}</td><td>{s.questionTypes.join(', ')}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm"><strong>Selection:</strong> {p.passRule}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <p className="text-xs text-muted-foreground">
        Last verified {p.lastVerified}; effective date {p.effectiveDate ?? 'not shown on the official page'}. Sources:{' '}
        {p.sourceUrls.map((u, i) => (<span key={u}>{i > 0 && ', '}<a className="inline-flex min-h-6 items-center underline" href={u} target="_blank" rel="noreferrer">official page {i + 1}</a></span>))}
      </p>
    </Card>
  );
}

export function ExamFormat() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">EPS-TOPIK exam format</h1>
      <p role="note" className="rounded-lg border border-border bg-accent-soft p-3 text-sm text-foreground">{EXAM_NOTICE}</p>
      <Profile p={EXAM_PROFILES.regular} />
      <Profile p={EXAM_PROFILES.special} />
      <p className="text-sm text-muted-foreground">
        Regular EPS-TOPIK, Special EPS-TOPIK, TOPIK I and TOPIK II are different tests. This course prepares for EPS-TOPIK only.
        The practice exam simulator (Phase 7) is an unofficial practice tool; it does not replicate the official test software.
      </p>
    </div>
  );
}
