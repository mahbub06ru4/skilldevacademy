import { useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { exportBackup, importBackup, validateBackup } from '@/lib/db';

type Pending = { data: unknown; counts: ReturnType<typeof validateBackup>['counts']; name: string };

export function BackupCard() {
  const [pending, setPending] = useState<Pending | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const file = useRef<HTMLInputElement>(null);

  const doExport = async () => {
    const data = await exportBackup();
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = `eps-korean-mastery-180-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    setMsg({ ok: true, text: `Backup downloaded: ${data.lessons.length} lessons, ${data.attempts.length} attempts, ${data.srs.length} flashcards, ${data.notebook.length} notes.` });
  };

  const choose = async (f: File | undefined) => {
    setPending(null); setMsg(null);
    if (!f) return;
    let data: unknown;
    try { data = JSON.parse(await f.text()); } catch { setMsg({ ok: false, text: 'That file is not valid JSON.' }); return; }
    const { errors, counts } = validateBackup(data);
    if (errors.length) { setMsg({ ok: false, text: `Cannot restore: ${errors.join(' ')}` }); return; }
    setPending({ data, counts, name: f.name });
  };

  const confirm = async () => {
    if (!pending) return;
    try { await importBackup(pending.data); setMsg({ ok: true, text: 'Restored. Your previous progress on this device was replaced.' }); }
    catch (e) { setMsg({ ok: false, text: `Restore failed: ${(e as Error).message}` }); }
    setPending(null); if (file.current) file.current.value = '';
  };

  return (
    <Card className="space-y-3">
      <h2 className="font-semibold">Backup and restore</h2>
      <p className="text-sm text-muted-foreground">Your progress lives only in this browser. Download a backup file to keep it safe or move it to another device by restoring the file there. There is no automatic sync.</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" onClick={() => void doExport()}><Download className="h-4 w-4" aria-hidden /> Download backup</Button>
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm focus-within:ring-2 focus-within:ring-ring">
          <Upload className="h-4 w-4" aria-hidden /> Choose backup file
          <input ref={file} type="file" accept="application/json,.json" className="sr-only" onChange={(e) => void choose(e.target.files?.[0])} />
        </label>
      </div>
      {pending && (
        <div role="alertdialog" aria-label="Confirm restore" className="space-y-2 rounded-lg border border-danger p-3 text-sm">
          <p><strong>{pending.name}</strong> contains {pending.counts.lessons} lessons, {pending.counts.attempts} attempts, {pending.counts.srs} flashcards and {pending.counts.notebook} notes.</p>
          <p>Restoring <strong>replaces all progress currently stored on this device</strong>. This cannot be undone.</p>
          <div className="flex gap-2"><Button onClick={() => void confirm()}>Replace my progress</Button><Button variant="outline" onClick={() => { setPending(null); if (file.current) file.current.value = ''; }}>Cancel</Button></div>
        </div>
      )}
      {msg && <p role="status" className={msg.ok ? 'text-sm text-success' : 'text-sm text-danger'}>{msg.text}</p>}
    </Card>
  );
}
