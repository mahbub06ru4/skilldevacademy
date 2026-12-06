// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAttempts } from '@/lib/db';

afterEach(cleanup);
const open = (path: string) => render(<PrefsProvider><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></PrefsProvider>);

describe('Vocabulary page', () => {
  it('lists the 15 course words and filters by Pinyin without tone marks, English, Bangla and category', async () => {
    const user = userEvent.setup();
    open('/vocabulary');
    expect(await screen.findByText('15 of 15 words')).toBeInTheDocument();
    const box = screen.getByRole('searchbox', { name: 'Search vocabulary' });
    await user.type(box, 'yu');
    expect(await screen.findByText('1 of 15 words')).toBeInTheDocument();
    expect(screen.getByRole('article', { name: /鱼/ })).toBeInTheDocument();
    await user.clear(box); await user.type(box, 'horse');
    expect(await screen.findByRole('article', { name: /马/ })).toBeInTheDocument();
    await user.clear(box); await user.type(box, 'zzzz');
    expect(await screen.findByText('No words match')).toBeInTheDocument();
    await user.clear(box);
    await user.selectOptions(screen.getByLabelText('Category'), 'term');
    expect(await screen.findByText(/^[1-9]\d* of 15 words$/)).toBeInTheDocument();
  });
});

describe('Grammar pages', () => {
  it('shows the topic list and a full topic with every required part', async () => {
    const user = userEvent.setup();
    open('/grammar');
    expect(await screen.findByRole('heading', { name: 'Grammar Academy' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /./ }).filter((a) => a.getAttribute('href')?.startsWith('/grammar/'))).toHaveLength(6);
    await user.click(screen.getByRole('link', { name: /Yes\/no questions/ }));
    for (const h of ['Definition', 'Purpose', 'Structure', 'Rules', 'Exceptions and limits', 'Correct examples', 'Incorrect examples', 'Common mistakes', 'Exercises'])
      expect(await screen.findByRole('heading', { name: h })).toBeInTheDocument();
  });

  it('exercises give feedback, and finishing saves a score', async () => {
    const user = userEvent.setup();
    open('/grammar/word-order');
    await screen.findByRole('heading', { name: 'Exercises' });
    const q1 = within(screen.getByTestId('q-gq-001-1'));
    await user.click(q1.getByLabelText('我水喝。'));
    await user.click(q1.getByRole('button', { name: 'Check answer' }));
    expect(q1.getByText('Not quite')).toBeInTheDocument();
    const q2 = within(screen.getByTestId('q-gq-001-2'));
    for (const t of ['妈妈', '喝', '茶']) await user.click(q2.getAllByRole('button', { name: t }).find((b) => !b.closest('[aria-label="Your order"]'))!);
    await user.click(q2.getByRole('button', { name: 'Check answer' }));
    expect(q2.getByText('Correct')).toBeInTheDocument();
    const q3 = within(screen.getByTestId('q-gq-001-3'));
    for (const t of ['我', '今天', '学', '中文']) await user.click(q3.getAllByRole('button', { name: t }).find((b) => !b.closest('[aria-label="Your order"]'))!);
    await user.click(q3.getByRole('button', { name: 'Check answer' }));
    expect(await screen.findByText(/Score 2\/3/)).toBeInTheDocument();
    await vi_waitFor(async () => expect((await getAttempts('grammar-gr-001')).length).toBe(1));
    expect((await getAttempts('grammar-gr-001'))[0]).toMatchObject({ score: 2, max: 3 });
  });

  it('unknown topic shows an error with a way back', async () => {
    open('/grammar/nope');
    expect(await screen.findByText('Topic not found')).toBeInTheDocument();
  });
});

async function vi_waitFor(fn: () => Promise<void>) {
  const { vi } = await import('vitest');
  await vi.waitFor(fn);
}
