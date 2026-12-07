import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { playAudio, useKoreanVoice, audioUrl, type PlayResult } from '@/lib/audio';
import { usePrefs } from '@/lib/prefs-context';

const btn = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-lg border border-border bg-card px-2 text-sm';

/** Listen / Slow buttons for a Korean text. Says plainly when the sound is a synthetic voice or not available. */
export function Speak({ text, audioId, label }: { text: string; audioId?: string | null; label?: string }) {
  const { prefs } = usePrefs();
  const hasVoice = useKoreanVoice();
  const [res, setRes] = useState<PlayResult | null>(null);
  const can = hasVoice || !!audioUrl(audioId);
  const play = async (rate: number) => setRes(await playAudio({ text, audioId, rate }));
  const what = label ?? text;
  if (!can) return <span className="text-xs text-muted-foreground" role="note">Audio unavailable on this device (no Korean voice).</span>;
  return (
    <span className="inline-flex flex-wrap items-center gap-1 align-middle">
      <button type="button" className={btn} onClick={() => play(prefs.audioRate)} aria-label={`Listen: ${what}`}><Volume2 className="h-4 w-4" aria-hidden="true" /></button>
      <button type="button" className={btn} onClick={() => play(prefs.slowRate)} aria-label={`Listen slowly: ${what}`}>Slow</button>
      {res === 'synthetic' && <span className="text-xs text-muted-foreground" role="status">Synthetic voice, not a native recording.</span>}
    </span>
  );
}
