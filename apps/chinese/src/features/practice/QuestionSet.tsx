import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { AnswerRecord, Question } from '@skilldev/core';
import { QuestionCard } from '@/components/lesson/QuestionCard';
import { Button } from '@/components/ui/button';
import { getAttempts, saveAttempt } from '@/lib/db';

/** A set of practice questions with feedback, a final score, a saved attempt and "practise again". */
export function QuestionSet({ scopeId, questions }: { scopeId: string; questions: Question[] }) {
  const [records, setRecords] = useState<Record<string, AnswerRecord>>({});
  const [round, setRound] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const total = questions.length, answered = Object.keys(records).length;
  const score = Object.values(records).filter((r) => r.correct).length;
  useEffect(() => { void getAttempts(scopeId).then((a) => setBest(a.length ? Math.max(...a.map((x) => x.score)) : null)); }, [scopeId]);
  useEffect(() => {
    if (total > 0 && answered === total) {
      void saveAttempt({ id: `${scopeId}-${Date.now()}`, scopeId, takenAt: Date.now(), score, max: total });
      setBest((b) => Math.max(b ?? 0, score));
    }
  }, [answered, total]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="space-y-3">
      {questions.map((q, i) => (
        <QuestionCard key={`${round}-${q.id}`} q={q} index={i} record={records[q.id]}
          onAnswer={(r) => setRecords((m) => { const n = { ...m }; if (r) n[q.id] = r; else delete n[q.id]; return n; })} />
      ))}
      <div className="flex flex-wrap items-center gap-3">
        <p role="status" className="text-sm text-muted-foreground">
          Answered {answered}/{total}{answered === total && total > 0 && ` · Score ${score}/${total}`}{best !== null && ` · Best saved ${best}/${total}`}
        </p>
        {answered > 0 && <Button size="sm" variant="outline" onClick={() => { setRecords({}); setRound((r) => r + 1); }}><RotateCcw className="h-4 w-4" aria-hidden /> Practise again</Button>}
      </div>
    </div>
  );
}
