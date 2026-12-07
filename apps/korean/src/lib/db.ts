import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { LessonProgress, QuizAttempt, SrsCard } from '@skilldev/core';

// IndexedDB persistence for learning data. Local to this browser; there is no sync.
export interface Note { id: string; vocabId?: string; word?: string; note: string; createdAt: number; updatedAt?: number }

interface EpsDb extends DBSchema {
  lessons: { key: string; value: LessonProgress };
  srs: { key: string; value: SrsCard };
  attempts: { key: string; value: QuizAttempt; indexes: { 'by-date': number } };
  notebook: { key: string; value: Note };
}

let dbPromise: Promise<IDBPDatabase<EpsDb>> | undefined;

export function getDb() {
  dbPromise ??= openDB<EpsDb>('eps-korean-mastery-180', 1, {
    upgrade(db) {
      db.createObjectStore('lessons', { keyPath: 'lessonId' });
      db.createObjectStore('srs', { keyPath: 'itemId' });
      const a = db.createObjectStore('attempts', { keyPath: 'id' });
      a.createIndex('by-date', 'takenAt');
      db.createObjectStore('notebook', { keyPath: 'id' });
    },
  });
  return dbPromise;
}

export async function getLessonProgress(lessonId: string): Promise<LessonProgress | undefined> {
  return (await getDb()).get('lessons', lessonId);
}

export async function saveLessonProgress(p: LessonProgress): Promise<void> {
  await (await getDb()).put('lessons', p);
}

export async function getAllLessonProgress(): Promise<LessonProgress[]> {
  return (await getDb()).getAll('lessons');
}

export async function completedDays(): Promise<Set<number>> {
  return new Set((await getAllLessonProgress()).filter((p) => p.completedAt).map((p) => p.day));
}

export async function exportBackup() {
  const db = await getDb();
  return {
    app: 'eps-korean-mastery-180',
    version: 1,
    exportedAt: new Date().toISOString(),
    lessons: await db.getAll('lessons'),
    srs: await db.getAll('srs'),
    attempts: await db.getAll('attempts'),
    notebook: await db.getAll('notebook'),
  };
}

export async function saveAttempt(a: QuizAttempt): Promise<void> {
  await (await getDb()).put('attempts', a);
}

export async function getAttempts(scopeId: string): Promise<QuizAttempt[]> {
  return (await (await getDb()).getAll('attempts')).filter((a) => a.scopeId === scopeId).sort((x, y) => x.takenAt - y.takenAt);
}

export async function getAllSrs(): Promise<SrsCard[]> {
  return (await getDb()).getAll('srs');
}

export async function putSrs(card: SrsCard): Promise<void> {
  await (await getDb()).put('srs', card);
}

export const getAllAttempts = async (): Promise<QuizAttempt[]> => (await getDb()).getAll('attempts');
export const getNotes = async (): Promise<Note[]> => (await (await getDb()).getAll('notebook')).sort((a, b) => b.createdAt - a.createdAt);
export const putNote = async (n: Note): Promise<void> => { await (await getDb()).put('notebook', n); };
export const deleteNote = async (id: string): Promise<void> => { await (await getDb()).delete('notebook', id); };

export type Backup = Awaited<ReturnType<typeof exportBackup>>;

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const num = (x: unknown) => typeof x === 'number' && Number.isFinite(x);
const str = (x: unknown) => typeof x === 'string' && x.length > 0;

/** Validate an untrusted backup file. Nothing is written unless this returns no errors. */
export function validateBackup(data: unknown): { errors: string[]; counts: { lessons: number; srs: number; attempts: number; notebook: number } } {
  const errors: string[] = [];
  const counts = { lessons: 0, srs: 0, attempts: 0, notebook: 0 };
  if (!isObj(data)) return { errors: ['Not a backup file (expected a JSON object).'], counts };
  if (data.app !== 'eps-korean-mastery-180') errors.push('This file is not an EPS Korean Mastery 180 backup.');
  if (data.version !== 1) errors.push(`Unsupported backup version: ${String(data.version)}.`);
  const check = (key: keyof typeof counts, ok: (r: Record<string, unknown>) => boolean, what: string) => {
    const arr = data[key];
    if (!Array.isArray(arr)) { errors.push(`Missing list: ${key}.`); return; }
    counts[key] = arr.length;
    const bad = arr.findIndex((r) => !isObj(r) || !ok(r));
    if (bad >= 0) errors.push(`${key}: record ${bad + 1} is invalid (${what}).`);
  };
  check('lessons', (r) => str(r.lessonId) && num(r.day) && Array.isArray(r.viewedSections) && isObj(r.answers), 'needs lessonId, day, viewedSections, answers');
  check('srs', (r) => str(r.itemId) && num(r.dueAt) && num(r.intervalDays) && num(r.ease) && num(r.reps), 'needs itemId, dueAt, intervalDays, ease, reps');
  check('attempts', (r) => str(r.id) && str(r.scopeId) && num(r.takenAt) && num(r.score) && num(r.max), 'needs id, scopeId, takenAt, score, max');
  check('notebook', (r) => str(r.id) && typeof r.note === 'string' && num(r.createdAt), 'needs id, note, createdAt');
  return { errors, counts };
}

/** Replace all local learning data with a validated backup, in one transaction. */
export async function importBackup(data: unknown): Promise<void> {
  const { errors } = validateBackup(data);
  if (errors.length) throw new Error(errors.join(' '));
  const b = data as Backup;
  const db = await getDb();
  const tx = db.transaction(['lessons', 'srs', 'attempts', 'notebook'], 'readwrite');
  for (const name of ['lessons', 'srs', 'attempts', 'notebook'] as const) await tx.objectStore(name).clear();
  for (const r of b.lessons) await tx.objectStore('lessons').put(r);
  for (const r of b.srs) await tx.objectStore('srs').put(r);
  for (const r of b.attempts) await tx.objectStore('attempts').put(r);
  for (const r of b.notebook) await tx.objectStore('notebook').put(r);
  await tx.done;
}
