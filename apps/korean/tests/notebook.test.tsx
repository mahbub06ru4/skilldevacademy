// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import axe from 'axe-core';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getDb } from '@/lib/db';
import { ALL_VOCAB } from '@/data/lessons';

afterEach(cleanup);
beforeEach(async () => { await (await getDb()).clear('notebook'); });
const go = () => render(<PrefsProvider><MemoryRouter initialEntries={['/notebook']}><App /></MemoryRouter></PrefsProvider>);
const scan = async () => (await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })).violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).join('|'));

describe('notebook', () => {
  it('starts empty, rejects an empty note, then adds, edits, searches and deletes with confirmation', async () => {
    const user = userEvent.setup();
    go();
    await screen.findByText(/No notes yet/);
    await user.click(screen.getByRole('button', { name: 'Add note' }));
    expect((await screen.findByRole('alert')).textContent).toMatch(/Write something/);
    expect(await (await getDb()).getAll('notebook')).toHaveLength(0);

    const w = ALL_VOCAB[0];
    await user.type(screen.getByLabelText(/Korean word/), w.ko);
    expect(screen.getByTestId('preview')).toBeTruthy();
    await user.type(screen.getByLabelText('Note'), 'Remember this one');
    expect(await scan()).toEqual([]);
    await user.click(screen.getByRole('button', { name: 'Add note' }));
    await waitFor(() => expect(screen.getAllByTestId('note')).toHaveLength(1));
    let saved = await (await getDb()).getAll('notebook');
    expect(saved[0]).toMatchObject({ note: 'Remember this one', word: w.ko, vocabId: w.id });

    await user.type(screen.getByLabelText('Note'), 'A free note about grammar');
    await user.click(screen.getByRole('button', { name: 'Add note' }));
    await waitFor(() => expect(screen.getAllByTestId('note')).toHaveLength(2));

    await user.type(screen.getByLabelText('Search notes'), 'grammar');
    expect(screen.getAllByTestId('note')).toHaveLength(1);
    await user.clear(screen.getByLabelText('Search notes'));
    await user.type(screen.getByLabelText('Search notes'), 'zzzz');
    expect(screen.getByText(/No notes match/)).toBeTruthy();
    await user.clear(screen.getByLabelText('Search notes'));

    const first = screen.getAllByTestId('note').find((n) => n.textContent!.includes('Remember this one'))!;
    await user.click(within(first).getByRole('button', { name: 'Edit' }));
    const box = screen.getByLabelText('Note') as HTMLTextAreaElement;
    expect(box.value).toBe('Remember this one');
    await user.clear(box); await user.type(box, 'Changed');
    await user.click(screen.getByRole('button', { name: 'Save changes' }));
    await waitFor(async () => expect((await (await getDb()).getAll('notebook')).map((n) => n.note).sort()).toEqual(['A free note about grammar', 'Changed']));
    expect(await (await getDb()).getAll('notebook')).toHaveLength(2);

    const target = screen.getAllByTestId('note').find((n) => n.textContent!.includes('Changed'))!;
    await user.click(within(target).getByRole('button', { name: 'Delete' }));
    expect(await scan()).toEqual([]);
    await user.click(within(target).getByRole('button', { name: 'Keep note' }));
    expect(await (await getDb()).getAll('notebook')).toHaveLength(2);
    await user.click(within(target).getByRole('button', { name: 'Delete' }));
    await user.click(within(target).getByRole('button', { name: 'Delete note' }));
    await waitFor(async () => expect(await (await getDb()).getAll('notebook')).toHaveLength(1));
    saved = await (await getDb()).getAll('notebook');
    expect(saved[0].note).toBe('A free note about grammar');
  }, 30000);
});
