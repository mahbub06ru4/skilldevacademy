// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { exportBackup, getAllAttempts, getAllLessonProgress, getDb, getNotes } from '@/lib/db';

const open = (p: string) => render(<PrefsProvider><MemoryRouter initialEntries={[p]}><App /></MemoryRouter></PrefsProvider>);
const clear = async () => { const db = await getDb(); for (const s of ['lessons', 'srs', 'attempts', 'notebook'] as const) await db.clear(s); };
beforeEach(clear);
afterEach(() => { cleanup(); vi.restoreAllMocks(); });
const now = Date.now();

describe('Dashboard', () => {
  it('with no data it says so and invents nothing', async () => {
    open('/dashboard');
    expect(await screen.findByText(/No activity yet, so there is nothing to chart/)).toBeInTheDocument();
    expect(screen.getByTestId('streak')).toHaveTextContent('0');
    expect(screen.getByTestId('due')).toHaveTextContent('0');
    expect(screen.getByText('0 of 180 lessons complete (0%). 3 of 180 lessons are written so far.')).toBeInTheDocument();
    expect(screen.getByText('No exams taken yet.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Continue with Day 1.' })).toHaveAttribute('href', '/lesson/1');
    expect(screen.queryByText(/weakest/)).toBeNull(); // no results, so no 'weakest area' claim
    expect(screen.getByText('No cross-device sync')).toBeInTheDocument();
  });

  it('shows real numbers from saved data: lessons, streak, due cards, skill scores, exam scores, suggestions', async () => {
    const db = await getDb();
    await db.put('lessons', { lessonId: 'mm180-l001', day: 1, startedAt: now, updatedAt: now, viewedSections: [], answers: {}, speakingConfirmed: true, bestScore: 100, completedAt: now });
    await db.put('srs', { itemId: 'vocab:zh-v-001', dueAt: now - 1000, intervalDays: 1, ease: 2.5, reps: 1, lastReviewedAt: now });
    await db.put('attempts', { id: 'a1', scopeId: 'grammar-gr-001', takenAt: now, score: 1, max: 3 });
    await db.put('attempts', { id: 'a2', scopeId: 'exam-asm-w01', takenAt: now, score: 8, max: 10, bySkill: { grammar: [1, 4], listening: [3, 3] } });
    open('/dashboard');
    expect(await screen.findByText(/1 of 180 lessons complete \(1%\)/)).toBeInTheDocument();
    expect(screen.getByTestId('streak')).toHaveTextContent('1');
    expect(screen.getByTestId('due')).toHaveTextContent('1');
    expect(screen.getByRole('link', { name: 'Day 2' })).toHaveAttribute('href', '/lesson/2');
    expect(screen.getByText('33%')).toBeInTheDocument(); // grammar best 1/3
    expect(screen.getByRole('img', { name: /WO1|W01/i })).toBeInTheDocument();
    expect(screen.getByText(/1 flashcard is due for review/)).toBeInTheDocument();
    expect(screen.getByText(/Grammar is your weakest area \(33%/)).toBeInTheDocument();
    expect(screen.getByText(/last practice exam, grammar was your weakest skill \(1\/4\)/)).toBeInTheDocument();
  });
});

describe('Progress and badges', () => {
  it('earned badges come only from saved activity; locked ones say how to earn them', async () => {
    const db = await getDb();
    await db.put('attempts', { id: 'p', scopeId: 'pinyin-drill', takenAt: now, score: 10, max: 10 });
    open('/progress');
    expect(await screen.findByText(/1 of 12 earned/)).toBeInTheDocument();
    expect(within(screen.getByTestId('badge-pinyin-ace')).getByText(/Earned/)).toBeInTheDocument();
    const locked = screen.getByTestId('badge-streak-7');
    expect(within(locked).getByText(/How to earn: Study on 7 days in a row/)).toBeInTheDocument();
    expect(within(locked).getByText('locked')).toBeInTheDocument();
    expect(screen.getByText(/\(pinyin-drill\)/)).toBeInTheDocument(); // history row
  });
});

describe('Notebook', () => {
  it('adds, searches, edits and deletes notes, persisting them', async () => {
    const user = userEvent.setup();
    open('/notebook');
    expect(await screen.findByText('No notes yet')).toBeInTheDocument();
    const add = screen.getByRole('button', { name: 'Add note' });
    expect(add).toBeDisabled();
    await user.type(screen.getByLabelText(/Or your own word/), '你好');
    await user.type(screen.getByLabelText('Note'), 'Greeting, remember third tone sandhi');
    await user.click(add);
    expect(await screen.findByText('Greeting, remember third tone sandhi')).toBeInTheDocument();
    expect((await getNotes())).toHaveLength(1);

    await user.selectOptions(screen.getByLabelText(/Course word/), 'zh-v-007');
    await user.type(screen.getByLabelText('Note'), 'horse - looks like a running animal');
    await user.click(screen.getByRole('button', { name: 'Add note' }));
    await waitFor(async () => expect(await getNotes()).toHaveLength(2));
    expect(screen.getAllByTestId('note')).toHaveLength(2);

    await user.type(screen.getByLabelText('Search notes'), 'horse');
    expect(screen.getAllByTestId('note')).toHaveLength(1);
    await user.clear(screen.getByLabelText('Search notes'));

    await user.click(screen.getAllByRole('button', { name: 'Edit note' })[1]);
    const box = screen.getByLabelText('Note');
    await user.clear(box); await user.type(box, 'Edited note');
    await user.click(screen.getByRole('button', { name: 'Save changes' }));
    expect(await screen.findByText('Edited note')).toBeInTheDocument();
    expect(await getNotes()).toHaveLength(2);

    await user.click(screen.getAllByRole('button', { name: 'Delete note' })[0]);
    await waitFor(async () => expect(await getNotes()).toHaveLength(1));
  });
});

describe('Backup and restore', () => {
  it('exports everything and restores it only after explicit confirmation', async () => {
    const db = await getDb();
    await db.put('attempts', { id: 'keep', scopeId: 'pinyin-drill', takenAt: now, score: 7, max: 10 });
    await db.put('notebook', { id: 'n1', word: '好', note: 'good', createdAt: now });
    const backup = await exportBackup();
    expect(backup).toMatchObject({ app: 'mandarin-mastery-180', version: 1 });

    // download
    let blob: Blob | undefined;
    URL.createObjectURL = (b: Blob | MediaSource) => { blob = b as Blob; return 'blob:x'; };
    URL.revokeObjectURL = () => {};
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const user = userEvent.setup();
    open('/settings');
    await user.click(await screen.findByRole('button', { name: /Download backup/ }));
    expect(click).toHaveBeenCalled();
    expect(await screen.findByText(/Backup downloaded: 0 lessons, 1 attempts, 0 flashcards, 1 notes/)).toBeInTheDocument();
    const text = await blob!.text();
    expect(JSON.parse(text)).toMatchObject({ app: 'mandarin-mastery-180', attempts: [{ id: 'keep' }], notebook: [{ id: 'n1' }] });

    // invalid files are refused and change nothing
    const input = document.querySelector('input[type=file]') as HTMLInputElement;
    const upload = (content: string) => fireEvent.change(input, { target: { files: [new File([content], 'b.json', { type: 'application/json' })] } });
    upload('not json');
    expect(await screen.findByText(/not valid JSON/)).toBeInTheDocument();
    upload(JSON.stringify({ app: 'other', version: 1 }));
    expect(await screen.findByText(/not a Mandarin Mastery 180 backup/)).toBeInTheDocument();
    expect(await getAllAttempts()).toHaveLength(1);

    // valid file: needs confirmation, cancel changes nothing, confirm replaces
    const other = { ...backup, attempts: [{ id: 'new', scopeId: 'grammar-gr-001', takenAt: now, score: 3, max: 3 }], notebook: [], lessons: [] };
    upload(JSON.stringify(other));
    const dlg = await screen.findByRole('alertdialog', { name: 'Confirm restore' });
    expect(dlg).toHaveTextContent(/replaces all progress currently stored/);
    await user.click(within(dlg).getByRole('button', { name: 'Cancel' }));
    expect((await getAllAttempts()).map((a) => a.id)).toEqual(['keep']);
    upload(JSON.stringify(other));
    await user.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Replace my progress' }));
    expect(await screen.findByText(/Restored/)).toBeInTheDocument();
    expect((await getAllAttempts()).map((a) => a.id)).toEqual(['new']);
    expect(await getNotes()).toHaveLength(0);
    expect(await getAllLessonProgress()).toHaveLength(0);
  });
});
