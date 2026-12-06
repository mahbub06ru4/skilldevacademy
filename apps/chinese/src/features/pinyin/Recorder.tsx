import { useEffect, useRef, useState } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

type State = 'idle' | 'requesting' | 'recording' | 'ready' | 'denied' | 'unsupported' | 'error';
const MAX_SECONDS = 30;

/**
 * Records the learner's voice for self-comparison. The microphone is requested only when the learner
 * presses "Record", the audio stays in this page's memory (never uploaded), and no accuracy score is given.
 */
export function Recorder() {
  const [state, setState] = useState<State>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const release = () => { stream.current?.getTracks().forEach((t) => t.stop()); stream.current = null; clearTimeout(timer.current); };
  useEffect(() => () => { release(); if (rec.current?.state === 'recording') rec.current.stop(); }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  const start = async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return setState('unsupported');
    setState('requesting');
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = s;
      const r = new MediaRecorder(s);
      const chunks: BlobPart[] = [];
      r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      r.onstop = () => {
        release();
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType || 'audio/webm' })));
        setState('ready');
      };
      rec.current = r;
      r.start();
      setState('recording');
      timer.current = setTimeout(() => r.state === 'recording' && r.stop(), MAX_SECONDS * 1000);
    } catch (e) {
      release();
      setState((e as DOMException)?.name === 'NotAllowedError' || (e as DOMException)?.name === 'SecurityError' ? 'denied' : 'error');
    }
  };
  const stop = () => rec.current?.state === 'recording' && rec.current.stop();
  const discard = () => { setUrl(null); setState('idle'); };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {state !== 'recording' ? (
          <Button onClick={start} disabled={state === 'requesting'}><Mic className="h-4 w-4" aria-hidden /> {url ? 'Record again' : 'Record'}</Button>
        ) : (
          <Button variant="outline" onClick={stop}><Square className="h-4 w-4" aria-hidden /> Stop recording</Button>
        )}
        {url && <Button variant="ghost" onClick={discard}><Trash2 className="h-4 w-4" aria-hidden /> Delete recording</Button>}
        {state === 'recording' && <span role="status" className="text-sm font-semibold text-danger">Recording… (stops automatically after {MAX_SECONDS} seconds)</span>}
        {state === 'requesting' && <span role="status" className="text-sm">Waiting for microphone permission…</span>}
      </div>
      {url && <audio controls src={url} aria-label="Your recording" className="w-full" />}
      {state === 'denied' && <p role="alert" className="text-sm text-danger">Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.</p>}
      {state === 'unsupported' && <p role="alert" className="text-sm text-danger">This browser cannot record audio, or the page is not served over a secure connection.</p>}
      {state === 'error' && <p role="alert" className="text-sm text-danger">Could not start recording. Check that a microphone is connected.</p>}
      <p className="text-sm text-muted-foreground">
        The browser asks for microphone permission only when you press Record. Your recording stays on this device and is lost when you leave the page.
        It is not scored: listen to the model audio, then to yourself, and compare the pitch shapes and sounds.
      </p>
    </div>
  );
}
