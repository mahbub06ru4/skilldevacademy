import { useEffect, useState } from 'react';
import { AudioButton } from '@/components/lesson/AudioButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ErrorState, LoadingState } from '@/components/ui/states';
import { getAttempts, saveAttempt } from '@/lib/db';
import { Recorder } from '@/features/pinyin/Recorder';
import { useDialogues } from './data';
import type { DLine } from './types';

export const CHECKS = ['I kept each tone as in the model', 'I spoke the whole line without stopping', 'I matched the rhythm and speed of the model'] as const;

function Practice({ line }: { line: DLine }) {
  const [checked, setChecked] = useState<boolean[]>(CHECKS.map(() => false));
  const [history, setHistory] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const scope = `speaking-${line.id}`;
  useEffect(() => { setChecked(CHECKS.map(() => false)); setSaved(false); void getAttempts(scope).then((a) => setHistory(a.length)); }, [scope]);
  const save = async () => {
    await saveAttempt({ id: `${scope}-${Date.now()}`, scopeId: scope, takenAt: Date.now(), score: checked.filter(Boolean).length, max: CHECKS.length });
    setSaved(true); setHistory((h) => (h ?? 0) + 1);
  };
  return (
    <div className="space-y-4">
      <Card className="space-y-2">
        <h2 className="font-semibold">1. Listen to the model</h2>
        <p lang="zh-CN" className="font-hanzi text-2xl">{line.text}</p>
        <p className="text-primary">{line.reading}</p>
        <p>{line.en}</p><p lang="bn" className="font-bangla">{line.bn}</p>
        <AudioButton text={line.text} audioId={line.audioId} label={`line ${line.id}`} />
      </Card>
      <Card className="space-y-2"><h2 className="font-semibold">2. Record yourself and compare</h2><Recorder /></Card>
      <Card className="space-y-2">
        <h2 className="font-semibold">3. Self-check</h2>
        <p className="text-sm text-muted-foreground">Listen to your recording next to the model, then tick honestly. This is your own judgement; the app does not assess pronunciation.</p>
        {CHECKS.map((c, i) => (
          <label key={c} className="flex min-h-11 items-center gap-2">
            <input type="checkbox" checked={checked[i]} onChange={() => setChecked((a) => a.map((v, k) => (k === i ? !v : v)))} className="h-5 w-5 accent-[rgb(var(--primary))]" /> {c}
          </label>
        ))}
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" onClick={() => void save()}>Save this practice</Button>
          {saved && <span role="status" className="text-sm text-success">Saved</span>}
          {history !== null && <span className="text-sm text-muted-foreground">Practice sessions saved for this line: {history}</span>}
        </div>
      </Card>
    </div>
  );
}

export function SpeakingLab() {
  const { data, failed } = useDialogues();
  const [id, setId] = useState('');
  if (failed) return <ErrorState title="Could not load practice lines" />;
  if (!data) return <LoadingState label="Loading practice lines" />;
  const lines = data.flatMap((d) => d.lines.map((l) => ({ ...l, dlg: d.title.en })));
  const line = lines.find((l) => l.id === id) ?? lines[0];
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Speaking Laboratory</h1>
        <p className="text-muted-foreground">Listen to a model line, record yourself, and compare by ear. Recordings stay on your device and are never uploaded or scored.</p>
        <Badge>{lines.length} practice lines</Badge>
      </header>
      <label className="flex flex-wrap items-center gap-2 text-sm">Practice line
        <select value={line.id} onChange={(e) => setId(e.target.value)} className="min-h-11 min-w-0 max-w-full rounded-lg border bg-background px-2">
          {lines.map((l) => <option key={l.id} value={l.id}>{l.dlg}: {l.text}</option>)}
        </select>
      </label>
      <Practice line={line} />
    </div>
  );
}
