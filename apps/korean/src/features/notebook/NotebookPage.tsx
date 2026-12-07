import { useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ALL_VOCAB } from '@/data/lessons';
import { deleteNote, getNotes, putNote, type Note } from '@/lib/db';
import { Ko, Tr } from '@/features/lessons/show';

const btn = 'min-h-11 rounded-lg px-4 font-medium';
const field = 'mt-1 block w-full rounded-lg border border-border bg-background px-3 py-2';
const newId = () => `n-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const findWord = (w: string) => { const t = w.trim(); return t ? ALL_VOCAB.find((v) => v.ko === t) : undefined; };
const fmt = (ts: number) => new Date(ts).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

/** Personal notes, kept only in this browser (IndexedDB). A note may name a Korean word; if it matches a lesson word, its meaning is shown. */
export function NotebookPage() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [word, setWord] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [asking, setAsking] = useState<string | null>(null);

  const load = () => getNotes().then(setNotes);
  useEffect(() => { load(); }, []);

  const reset = () => { setEditing(null); setWord(''); setText(''); setError(''); };
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) { setError('Write something in the note first.'); return; }
    const now = Date.now();
    const old = notes?.find((n) => n.id === editing);
    const match = findWord(word);
    const note: Note = { id: old?.id ?? newId(), note: text.trim(), createdAt: old?.createdAt ?? now, updatedAt: now };
    if (word.trim()) note.word = word.trim();
    if (match) note.vocabId = match.id;
    await putNote(note);
    reset();
    await load();
  };
  const edit = (n: Note) => { setEditing(n.id); setWord(n.word ?? ''); setText(n.note); setError(''); window.scrollTo?.({ top: 0 }); };
  const remove = async (id: string) => { await deleteNote(id); setAsking(null); if (editing === id) reset(); await load(); };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (notes ?? []).filter((n) => !q || n.note.toLowerCase().includes(q) || (n.word ?? '').toLowerCase().includes(q));
  }, [notes, query]);
  const preview = findWord(word);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Notebook</h1>
        <p className="text-muted-foreground">Your own notes on words, grammar and mistakes. They are saved only in this browser. Use Settings to download a backup, or you will lose them if you clear your browser data.</p>
      </header>

      <Card>
        <form className="space-y-3" onSubmit={save} aria-label={editing ? 'Edit note' : 'New note'}>
          <h2 className="text-lg font-semibold">{editing ? 'Edit note' : 'New note'}</h2>
          <label className="block text-sm font-medium" htmlFor="nb-word">Korean word (optional)
            <input id="nb-word" className={`${field} font-hangul`} lang="ko" list="nb-words" value={word} onChange={(e) => setWord(e.target.value)} autoComplete="off" />
          </label>
          <datalist id="nb-words">{ALL_VOCAB.map((v) => <option key={v.id} value={v.ko} />)}</datalist>
          {preview && <p className="text-sm" data-testid="preview"><Tr bn={preview.bn} en={preview.en} /></p>}
          <label className="block text-sm font-medium" htmlFor="nb-text">Note
            <textarea id="nb-text" className={field} rows={4} value={text} onChange={(e) => { setText(e.target.value); setError(''); }} aria-invalid={error ? true : undefined} aria-describedby={error ? 'nb-err' : undefined} />
          </label>
          {error && <p id="nb-err" role="alert" className="text-sm text-danger">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <button type="submit" className={`${btn} bg-primary text-primary-foreground`}>{editing ? 'Save changes' : 'Add note'}</button>
            {editing && <button type="button" className={`${btn} border border-border bg-card`} onClick={reset}>Cancel</button>}
          </div>
        </form>
      </Card>

      <section aria-labelledby="nb-list" className="space-y-3">
        <h2 id="nb-list" className="text-lg font-semibold">Your notes {notes && <span className="text-sm font-normal text-muted-foreground">({notes.length})</span>}</h2>
        {notes === null && <p role="status">Loading your notes…</p>}
        {notes && notes.length > 0 && (
          <label className="block text-sm font-medium" htmlFor="nb-search">Search notes
            <input id="nb-search" type="search" className={field} value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        )}
        {notes && notes.length === 0 && <p>No notes yet. Add your first one above.</p>}
        {notes && notes.length > 0 && shown.length === 0 && <p role="status">No notes match your search.</p>}
        <ul className="space-y-3">
          {shown.map((n) => {
            const v = n.vocabId ? ALL_VOCAB.find((x) => x.id === n.vocabId) : undefined;
            return (
              <li key={n.id}>
                <Card className="space-y-2" data-testid="note">
                  {n.word && <p className="flex flex-wrap items-baseline gap-2"><Ko className="text-xl">{n.word}</Ko>{v && <Badge>Lesson word</Badge>}</p>}
                  {v && <p className="text-sm"><Tr bn={v.bn} en={v.en} /></p>}
                  <p className="whitespace-pre-wrap">{n.note}</p>
                  <p className="text-xs text-muted-foreground">{n.updatedAt && n.updatedAt !== n.createdAt ? `Edited ${fmt(n.updatedAt)}` : `Added ${fmt(n.createdAt)}`}</p>
                  {asking === n.id
                    ? (
                      <div role="alertdialog" aria-label="Delete this note?" className="space-y-2 rounded-lg border border-border p-3">
                        <p className="text-sm">Delete this note? This cannot be undone.</p>
                        <div className="flex gap-2">
                          <button type="button" className={`${btn} border border-danger bg-card text-danger`} onClick={() => remove(n.id)}>Delete note</button>
                          <button type="button" className={`${btn} border border-border bg-card`} onClick={() => setAsking(null)}>Keep note</button>
                        </div>
                      </div>
                    )
                    : (
                      <div className="flex gap-2">
                        <button type="button" className={`${btn} border border-border bg-card`} onClick={() => edit(n)}>Edit</button>
                        <button type="button" className={`${btn} border border-border bg-card`} onClick={() => setAsking(n.id)}>Delete</button>
                      </div>
                    )}
                </Card>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
