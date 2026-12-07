import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { BD_EDITION_SOURCE, BD_LESSONS, lessonDay, type BdLesson } from '@/data/curriculum/bd-edition';
import { OFFICIAL_UNITS } from '@/data/curriculum/official-units';
import { LESSONS } from '@/data/lessons';
import { Link } from 'react-router-dom';

const WRITTEN = new Set(LESSONS.map((l) => l.unit));
const byTheme = (items: BdLesson[]) => {
  const out: { themeKo: string; themeEn: string; items: BdLesson[] }[] = [];
  for (const b of items) {
    const last = out[out.length - 1];
    if (last && last.themeKo === b.themeKo) last.items.push(b);
    else out.push({ themeKo: b.themeKo, themeEn: b.themeEn, items: [b] });
  }
  return out;
};

export function Curriculum() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">180-day curriculum</h1>
        <p className="text-muted-foreground">
          This course follows the HRD Korea Bangla self-study books: {BD_LESSONS.length} items, of which 5 are preliminary and 55 are numbered lessons (6 to 60).
          The plan below is our <strong>draft</strong>, not an official syllabus, and is awaiting review. Items 3 to 5 and lessons 6 to 60 are written as drafts; Hangul I and II are on the Hangul page;
          Hangul I and II are on the <Link className="text-primary underline" to="/hangul">Hangul page</Link>.
        </p>
        <Badge>Needs review</Badge>
      </header>

      <Card className="space-y-1 text-sm">
        <h2 className="font-semibold">How the 180 days are laid out (draft)</h2>
        <p>Each month has 30 days: days 7, 14, 21 and 28 are revision days, day 30 is the monthly check, and the other 25 are teaching days. Every lesson takes two teaching days. Month 1 starts with the 5 preliminary items (9 days). Months 1 to 6 cover lessons 6 to 13, 14 to 25, 26 to 35, 36 to 47, 48 to 59 and 60. Month 6 has one new lesson, so its other days go to practice exams, error analysis and revision: see the <Link className="text-primary underline" to="/final">final month plan</Link>.</p>
      </Card>

      {byTheme(BD_LESSONS).map((t) => (
        <section key={t.themeKo + t.items[0].n} aria-label={t.themeEn} className="space-y-2">
          <h2 className="text-lg font-semibold">
            <span lang="ko" className="font-hangul">{t.themeKo}</span> · {t.themeEn} <span className="text-sm font-normal text-muted-foreground">(Book {t.items[0].book})</span>
          </h2>
          <ol className="grid gap-2 sm:grid-cols-2">
            {t.items.map((b) => (
              <li key={b.n}>
                <Card className="flex h-full gap-3 p-3">
                  <span className="w-8 shrink-0 text-lg font-bold text-primary" aria-label={`Item ${b.n}`}>{b.n}</span>
                  <div className="min-w-0 text-sm">
                    <p lang="ko" className="font-hangul font-semibold">{b.titleKo}</p>
                    <p>{b.titleEn} <span className="text-muted-foreground">(our translation)</span></p>
                    {b.grammar.length > 0 && <p lang="ko" className="font-hangul text-muted-foreground">{b.grammar.join(' · ')}</p>}
                    <p className="text-xs text-muted-foreground">
                      {b.n <= 2 ? 'Month 1 · see the Hangul page' : `Month ${b.month}, plan day ${lessonDay(b.n)} · ${WRITTEN.has(b.n) ? 'written (draft)' : 'not written yet'}`}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="text-xs text-muted-foreground">Source: {BD_EDITION_SOURCE}. Korean titles and the grammar column are read from the books' contents page and chart on 2026-12-07; English titles are ours.</p>

      <details className="rounded-xl border border-border p-3">
        <summary className="cursor-pointer font-semibold">The 2024 NEW edition unit list (not followed by this course)</summary>
        <div className="mt-3 space-y-2 text-sm">
          <p className="text-muted-foreground">HRD Korea also publishes a newer 2024 standard textbook with a different unit list. We read its list from the Book 2 PDF's chart; Book 1 of that edition has not been read, so its titles are unconfirmed. Kept for reference only.</p>
          <ol className="grid gap-1 sm:grid-cols-2">
            {OFFICIAL_UNITS.map((u) => <li key={u.id}><span className="font-semibold">{u.unit}.</span> <span lang="ko" className="font-hangul">{u.titleKo}</span> <span className="text-muted-foreground">{u.titleEn}</span></li>)}
          </ol>
        </div>
      </details>
    </div>
  );
}
