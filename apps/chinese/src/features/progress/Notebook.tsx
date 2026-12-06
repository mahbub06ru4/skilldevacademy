import { useEffect, useMemo, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import type { VocabItem } from '@skilldev/core';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState, LoadingState } from '@/components/ui/states';
import { loadVocab } from '@/lib/content';
import { deleteNote, getNotes, putNote, type Note } from '@/lib/db';

export function Notebook() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [vocab, setVocab] = useState<VocabItem[]>([]);
  const [word, setWord] = useState('');
  const [vocabId, setVocabId] = useState('');
  const [text, setText] = useState('');
  const [editing, setEditing] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const reload = () => getNotes().then(setNotes);
  useEffect(() => { void reload(); void loadVocab().then((m) => setVocab([...m.values()])); }, []);
  const byId = useMemo(() => new Map(vocab.map((v) => [v.id, v])), [vocab]);

  const canSave = text.trim().length > 0 && (word.trim().length > 0 || vocabId !== '');
  const reset = () => { setWord(''); setVocabId(''); setText(''); setEditing(null); };
  const save = async () => {
    if (!canSave) return;
    const old = notes?.find((n) => n.id === editing);
    await putNote({ id: editing ?? `note-${Date.now()}`, vocabId: vocabId || undefined, word: word.trim() || undefined, note: text.trim(), createdAt: old?.createdAt ?? Date.now(), updatedAt: Date.now() });
    reset(); await reload();
  };
  const edit = (n: Note) => { setEditing(n.id); setWord(n.word ?? ''); setVocabId(n.vocabId ?? ''); setText(n.note); };
  const shown = (notes ?? []).filter((n) => {
    const v = n.vocabId ? byId.get(n.vocabId) : undefined;
    return [n.word ?? '', n.note, v?.text ?? '', v?.en ?? ''].join(' ').toLowerCase().includes(q.trim().toLowerCase());
  });

  if (!notes) return <LoadingState label="Loading notebook" />;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Notebook</h1>
        <p className="text-muted-foreground">Your own notes on words and characters. Stored in this browser only and included in your backup.</p>
      </header>
      <Card className="space-y-3">
        <h2 className="font-semibold">{editing ? 'Edit note' : 'New note'}</h2>
        <label className="block text-sm">Course word (optional)
          <select value={vocabId} onChange={(e) => setVocabId(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border bg-background px-2">
            <option value="">None</option>
            {vocab.map((v) => <option key={v.id} value={v.id}>{v.text} ({v.reading}) {v.en}</option>)}
          </select>
        </label>
        <label className="block text-sm">Or your own word or phrase
          <input value={word} onChange={(e) => setWord(e.target.value)} lang="zh" className="mt-1 min-h-11 w-full rounded-lg border bg-background px-3" />
        </label>
        <label className="block text-sm">Note
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} className="mt-1 w-full rounded-lg border bg-background p-3" />
        </label>
        <div className="flex gap-2">
          <Button disabled={!canSave} onClick={() => void save()}>{editing ? 'Save changes' : 'Add note'}</Button>
          {editing && <Button variant="outline" onClick={reset}>Cancel</Button>}
        </div>
        {!canSave && <p className="text-xs text-muted-foreground">Choose a course word or type your own, and write a note.</p>}
      </Card>
      {notes.length > 0 && <label className="block text-sm">Search notes<input type="search" value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border bg-background px-3" /></label>}
      {notes.length === 0 ? <EmptyState title="No notes yet">Add your first note above.</EmptyState> : (
        <ul className="space-y-2" aria-label="Notes">
          {shown.map((n) => {
            const v = n.vocabId ? byId.get(n.vocabId) : undefined;
            return (
              <li key={n.id}>
                <Card className="space-y-1" data-testid="note">
                  <p className="flex flex-wrap items-baseline gap-2">
                    {v && <><span lang="zh" className="font-hanzi text-xl">{v.text}</span><span className="text-primary">{v.reading}</span><span className="text-sm">{v.en}</span></>}
                    {n.word && <span lang="zh" className="font-hanzi text-xl">{n.word}</span>}
                  </p>
                  <p className="whitespace-pre-wrap text-sm">{n.note}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" aria-label="Edit note" onClick={() => edit(n)}><Pencil className="h-4 w-4" aria-hidden /> Edit</Button>
                    <Button size="sm" variant="outline" aria-label="Delete note" onClick={() => { void deleteNote(n.id).then(reload); }}><Trash2 className="h-4 w-4" aria-hidden /> Delete</Button>
                  </div>
                </Card>
              </li>
            );
          })}
          {shown.length === 0 && <p className="text-sm text-muted-foreground">No notes match.</p>}
        </ul>
      )}
    </div>
  );
}
