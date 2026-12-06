// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAttempts } from '@/lib/db';

const spoken: { text: string; rate: number }[] = [];
function mockSpeech(voices: { lang: string }[]) {
  class U { text: string; rate = 1; lang = ''; voice: unknown; onend?: () => void; onerror?: () => void; constructor(t: string) { this.text = t; } }
  vi.stubGlobal('SpeechSynthesisUtterance', U);
  (window as unknown as { speechSynthesis: unknown }).speechSynthesis = {
    getVoices: () => voices, cancel: () => {}, addEventListener: () => {}, removeEventListener: () => {},
    speak: (u: U) => { spoken.push({ text: u.text, rate: u.rate }); setTimeout(() => u.onend?.(), 0); },
  };
}
const open = (p: string) => render(<PrefsProvider><MemoryRouter initialEntries={[p]}><App /></MemoryRouter></PrefsProvider>);
beforeEach(() => { spoken.length = 0; localStorage.clear(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); delete (window as unknown as { speechSynthesis?: unknown }).speechSynthesis; });

describe('Listening Laboratory', () => {
  it('says plainly that nothing can be played when there is no recording and no Chinese voice', async () => {
    mockSpeech([{ lang: 'en-US' }]);
    open('/listening');
    expect(await screen.findByText(/nothing can be played/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Play whole dialogue' })).toBeDisabled();
    expect(spoken).toHaveLength(0); // never falls back to an English voice
  });

  it('hides the transcript until asked, plays every line in order, and repeats a line three times', async () => {
    mockSpeech([{ lang: 'zh-CN' }]);
    const user = userEvent.setup();
    open('/listening');
    await screen.findByRole('heading', { name: 'Listening Laboratory' });
    expect(screen.queryByText('Nǐ hǎo!')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Play whole dialogue' }));
    await vi.waitFor(() => expect(spoken.map((s) => s.text)).toEqual(['你好！', '你好！你好吗？', '我很好。你呢？', '我也很好。']), { timeout: 6000 });
    spoken.length = 0;
    await user.click(screen.getAllByRole('button', { name: 'Repeat line three times' })[0]);
    await vi.waitFor(() => expect(spoken).toHaveLength(3), { timeout: 4000 });
    await user.click(screen.getByRole('button', { name: 'Show transcript' }));
    expect(screen.getAllByText('Nǐ hǎo!').length).toBeGreaterThan(0);
    spoken.length = 0;
    await user.click(screen.getAllByRole('button', { name: 'Syllable by syllable' })[0]);
    await vi.waitFor(() => expect(spoken.map((s) => s.text)).toEqual(['你', '好']), { timeout: 3000 });
    expect(spoken[0].rate).toBe(0.6);
  }, 20000);

  it('comprehension questions give feedback and save a score', async () => {
    mockSpeech([]);
    const user = userEvent.setup();
    open('/listening');
    await screen.findByText('Comprehension questions');
    const answer = async (id: string, opt: string) => {
      const q = within(screen.getByTestId(`q-${id}`));
      await user.click(q.getByLabelText(opt));
      await user.click(q.getByRole('button', { name: 'Check answer' }));
    };
    await answer('lq-001-1', 'Are you a student?');
    expect(within(screen.getByTestId('q-lq-001-1')).getByText('Not quite')).toBeInTheDocument();
    await answer('lq-001-2', 'Well');
    await answer('lq-001-3', 'And you?');
    expect(await screen.findByText(/Score 2\/3/)).toBeInTheDocument();
    await vi.waitFor(async () => expect((await getAttempts('listening-dlg-001')).length).toBe(1));
  });

  it('tone discrimination tab shows the drill', async () => {
    mockSpeech([{ lang: 'zh-CN' }]);
    const user = userEvent.setup();
    open('/listening');
    await user.click(await screen.findByRole('tab', { name: 'Tone discrimination' }));
    expect(await screen.findByText(/Question 1 of 10|1 \/ 10|1 of 10/i)).toBeInTheDocument();
  });
});

describe('Speaking Laboratory', () => {
  it('shows the model line, the recorder, and saves a self-check without claiming a score from the app', async () => {
    mockSpeech([{ lang: 'zh-CN' }]);
    const user = userEvent.setup();
    open('/speaking');
    expect(await screen.findByRole('heading', { name: 'Speaking Laboratory' })).toBeInTheDocument();
    expect(screen.getByText(/does not assess pronunciation/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Record/ })).toBeInTheDocument();
    await user.click(screen.getByLabelText(/kept each tone/));
    await user.click(screen.getByLabelText(/whole line/));
    await user.click(screen.getByRole('button', { name: 'Save this practice' }));
    expect(await screen.findByText('Saved')).toBeInTheDocument();
    const a = await getAttempts('speaking-dlg-001-1');
    expect(a).toHaveLength(1);
    expect(a[0]).toMatchObject({ score: 2, max: 3 });
  });
});
