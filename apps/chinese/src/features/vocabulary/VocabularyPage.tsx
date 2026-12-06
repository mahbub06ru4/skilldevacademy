import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { VocabItem } from '@skilldev/core';
import { VocabCard } from '@/components/lesson/VocabCard';
import { Badge } from '@/components/ui/badge';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/states';
import { loadVocab } from '@/lib/content';
import { stripTones } from '@/lib/pinyin';

/** Case-insensitive match over characters, Pinyin (with or without tone marks), English and Bangla. */
export const matchVocab = (v: VocabItem, q: string) => {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return [v.text, v.reading.toLowerCase(), stripTones(v.reading).toLowerCase(), stripTones(v.reading).replace(/\s/g, '').toLowerCase(), v.en.toLowerCase(), v.bn].some((f) => f.includes(s));
};

export function VocabularyPage() {
  const [items, setItems] = useState<VocabItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  useEffect(() => { loadVocab().then((m) => setItems([...m.values()]), () => setFailed(true)); }, []);
  const cats = useMemo(() => ['all', ...new Set((items ?? []).map((v) => v.category))], [items]);
  const shown = useMemo(() => (items ?? []).filter((v) => (cat === 'all' || v.category === cat) && matchVocab(v, q)), [items, q, cat]);

  if (failed) return <ErrorState title="Could not load vocabulary" />;
  if (!items) return <LoadingState label="Loading vocabulary" />;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Vocabulary Academy</h1>
        <p className="text-muted-foreground">Every word with Pinyin, English, Bangla, a Bangla sound guide and an example sentence. Words appear here as their lessons are written.</p>
        <Badge>{items.length} words (Days 1–3) · needs expert review</Badge>
      </header>
      <div className="flex flex-wrap gap-2">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search vocabulary</span>
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search"
            className="min-h-11 w-full rounded-lg border border-border bg-background pl-9 pr-3" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          Category
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="min-h-11 rounded-lg border border-border bg-background px-2">
            {cats.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
      </div>
      <p role="status" className="text-sm text-muted-foreground">{shown.length} of {items.length} words</p>
      {shown.length === 0 ? <EmptyState title="No words match">Try a different search or category.</EmptyState>
        : <ul className="space-y-3">{shown.map((v) => <li key={v.id}><VocabCard v={v} /></li>)}</ul>}
    </div>
  );
}
