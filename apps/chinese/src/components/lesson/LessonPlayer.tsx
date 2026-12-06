import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { SECTION_KEYS, SECTION_LABELS, evaluateCompletion, type AnswerRecord, type Lesson, type LessonProgress, type SectionKey, type VocabItem } from '@skilldev/core';
import { saveLessonProgress } from '@/lib/db';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BiText } from '@/components/lesson/Bi';
import { SectionView } from '@/components/lesson/SectionView';

export function LessonPlayer({ lesson, vocab, initial, hasNext }: { lesson: Lesson; vocab: Map<string, VocabItem>; initial: LessonProgress; hasNext: boolean }) {
  const [progress, setProgress] = useState(initial);
  const [idx, setIdx] = useState(0);
  const ref = useRef(progress);
  ref.current = progress;
  const section: SectionKey = SECTION_KEYS[idx];

  const update = (fn: (p: LessonProgress) => LessonProgress) => {
    const next = { ...fn(ref.current), updatedAt: Date.now() };
    ref.current = next;
    setProgress(next);
    void saveLessonProgress(next);
  };

  useEffect(() => {
    if (!ref.current.viewedSections.includes(section)) update((p) => ({ ...p, viewedSections: [...p.viewedSections, section] }));
  }, [section]); // eslint-disable-line react-hooks/exhaustive-deps

  const onAnswer = (qid: string, r: AnswerRecord | null) => update((p) => {
    const answers = { ...p.answers };
    if (r) answers[qid] = r; else delete answers[qid];
    const next = { ...p, answers };
    return { ...next, bestScore: Math.max(p.bestScore, evaluateCompletion(lesson, next).assessmentPct) };
  });
  const retake = () => update((p) => {
    const answers = { ...p.answers };
    lesson.assessment.forEach((q) => delete answers[q.id]);
    return { ...p, answers };
  });
  const complete = () => {
    if (evaluateCompletion(lesson, ref.current).ok) update((p) => ({ ...p, completedAt: Date.now() }));
  };

  const studied = SECTION_KEYS.filter((k) => progress.viewedSections.includes(k)).length;
  const go = (n: number) => { setIdx(n); window.scrollTo?.(0, 0); };

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <header className="space-y-2">
        <p className="text-sm text-muted-foreground">Day {lesson.day} of 180 {progress.completedAt && <span className="font-semibold text-success">· Completed</span>}</p>
        <h1 className="text-2xl font-bold"><BiText as="span" className="block" value={lesson.title} /></h1>
        <Progress value={(studied / SECTION_KEYS.length) * 100} label="Sections studied" />
        <p className="text-xs text-muted-foreground">{studied} of {SECTION_KEYS.length} sections opened. Opening sections does not complete the lesson: you must pass the exercises and the assessment.</p>
      </header>

      <div className="grid gap-4 lg:grid-cols-[14rem_1fr]">
        <div>
          <label className="block lg:hidden">
            <span className="sr-only">Lesson section</span>
            <select className="min-h-11 w-full rounded-lg border border-border bg-card px-3" value={idx} onChange={(e) => go(Number(e.target.value))}>
              {SECTION_KEYS.map((k, i) => <option key={k} value={i}>{i + 1}. {SECTION_LABELS[k]}</option>)}
            </select>
          </label>
          <nav aria-label="Lesson sections" className="hidden lg:block">
            <ol className="space-y-0.5">
              {SECTION_KEYS.map((k, i) => (
                <li key={k}>
                  <button type="button" onClick={() => go(i)} aria-current={i === idx ? 'step' : undefined}
                    className={`flex min-h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-sm ${i === idx ? 'bg-primary/10 font-semibold text-primary' : 'hover:bg-muted'}`}>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border text-[10px]">
                      {progress.viewedSections.includes(k) ? <Check className="h-3 w-3" aria-label="opened" /> : i + 1}
                    </span>
                    {SECTION_LABELS[k]}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <section aria-label={SECTION_LABELS[section]} className="min-w-0 space-y-4">
          <SectionView section={section} p={{ lesson, vocab, progress, onAnswer, onSpeaking: (v) => update((p) => ({ ...p, speakingConfirmed: v })), onRetakeAssessment: retake, onComplete: complete, nextDay: hasNext ? lesson.day + 1 : null }} />
          <div className="flex justify-between gap-2 border-t border-border pt-4">
            <Button variant="outline" disabled={idx === 0} onClick={() => go(idx - 1)}><ChevronLeft className="h-4 w-4" aria-hidden /> Previous</Button>
            <Button variant="outline" disabled={idx === SECTION_KEYS.length - 1} onClick={() => go(idx + 1)}>Next <ChevronRight className="h-4 w-4" aria-hidden /></Button>
          </div>
        </section>
      </div>
    </div>
  );
}
