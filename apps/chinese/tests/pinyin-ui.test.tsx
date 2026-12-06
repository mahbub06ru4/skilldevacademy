// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { App } from '@/app/App';
import { PrefsProvider } from '@/lib/prefs-context';
import { getAttempts, getDb } from '@/lib/db';
import { AudioButton } from '@/components/lesson/AudioButton';
import { playSequence, stopAudio } from '@/lib/audio';
import { Recorder } from '@/features/pinyin/Recorder';

const page = (path = '/pinyin') => render(<PrefsProvider><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></PrefsProvider>);
const tab = (name: string) => userEvent.click(screen.getByRole('tab', { name }));

// ---- speech synthesis mock ----
const spoken: { text: string; rate: number; lang: string }[] = [];
function mockSpeech(voices: { lang: string }[]) {
  class U { text: string; rate = 1; lang = ''; voice: unknown; onend?: () => void; onerror?: () => void; constructor(t: string) { this.text = t; } }
  vi.stubGlobal('SpeechSynthesisUtterance', U);
  (window as unknown as { speechSynthesis: unknown }).speechSynthesis = {
    getVoices: () => voices, cancel: () => {}, addEventListener: () => {}, removeEventListener: () => {},
    speak: (u: U) => { spoken.push({ text: u.text, rate: u.rate, lang: u.lang }); setTimeout(() => u.onend?.(), 0); },
  };
}
beforeEach(() => { spoken.length = 0; localStorage.clear(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); delete (window as unknown as { speechSynthesis?: unknown }).speechSynthesis; });

describe('Pinyin Learning Centre', () => {
  it('shows 21 initials with Chinese examples and explains y/w', async () => {
    page();
    expect(await screen.findByRole('heading', { name: 'Pinyin Learning Centre' })).toBeInTheDocument();
    const panel = screen.getByRole('tabpanel');
    expect(within(panel).getAllByText(/^IPA \//)).toHaveLength(21);
    expect(within(panel).getByText('y and w')).toBeInTheDocument();
    expect(within(panel).getAllByRole('button', { name: /^Play / }).length).toBeGreaterThan(21);
  });

  it('shows all finals and the spelling rules', async () => {
    page();
    await screen.findByRole('tablist');
    await tab('Finals');
    const panel = screen.getByRole('tabpanel');
    expect(within(panel).getByText('ueng')).toBeInTheDocument();
    expect(within(panel).getByText(/After j, q and x the sound ü is written u/)).toBeInTheDocument();
  });

  it('supports arrow-key navigation between tabs', async () => {
    const user = userEvent.setup();
    page();
    const first = await screen.findByRole('tab', { name: 'Initials' });
    first.focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Finals' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Record yourself' })).toHaveFocus();
  });

  it('syllable builder spells, marks tones and rejects impossible/rare combinations', async () => {
    page();
    await screen.findByRole('tablist');
    await tab('Syllable builder');
    const [ini, fin, tone] = screen.getAllByRole('combobox');
    const status = () => document.querySelector('[aria-live="polite"]') as HTMLElement;
    expect(status()).toHaveTextContent('bā');
    expect(status()).toHaveTextContent('standard Mandarin syllable');
    fireEvent.change(ini, { target: { value: 'j' } }); fireEvent.change(fin, { target: { value: 'ü' } }); fireEvent.change(tone, { target: { value: '4' } });
    expect(status()).toHaveTextContent('jù');
    fireEvent.change(ini, { target: { value: 'j' } }); fireEvent.change(fin, { target: { value: 'u' } });
    expect(status()).toHaveTextContent('cannot be combined');
    fireEvent.change(ini, { target: { value: 'n' } }); fireEvent.change(fin, { target: { value: 'ü' } }); fireEvent.change(tone, { target: { value: '3' } });
    expect(status()).toHaveTextContent('nǚ');
    fireEvent.change(ini, { target: { value: 'f' } }); fireEvent.change(fin, { target: { value: 'in' } });
    expect(status()).toHaveTextContent('not in the table');
    fireEvent.change(ini, { target: { value: '' } }); fireEvent.change(fin, { target: { value: 'iu' } }); fireEvent.change(tone, { target: { value: '3' } });
    expect(status()).toHaveTextContent('yǒu');
  });

  it('tones tab draws four contours, lets you compare a syllable in four tones and play them in order', async () => {
    mockSpeech([{ lang: 'zh-CN' }]);
    const user = userEvent.setup();
    page();
    await screen.findByRole('tablist');
    await tab('Tones');
    expect(screen.getAllByRole('img', { name: /First tone: pitch levels 5, then 5/ })).toHaveLength(1);
    expect(screen.getByRole('img', { name: /Third tone: pitch levels 2, then 1, then 4/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'ba' }));
    expect(screen.getAllByText('爸').length).toBeGreaterThan(0);
    await user.click(screen.getByRole('button', { name: /Play all four in order/ }));
    await waitFor(() => expect(spoken.map((s) => s.text)).toEqual(['巴', '拔', '把', '爸']), { timeout: 4000 });
  });

  it('listening drill: 10 validated questions, score saved', async () => {
    mockSpeech([{ lang: 'zh-CN' }]);
    const user = userEvent.setup();
    const db = await getDb(); await db.clear('attempts');
    page();
    await screen.findByRole('tablist');
    await tab('Listening drill');
    for (let i = 0; i < 10; i++) {
      expect(await screen.findByText(`Question ${i + 1} of 10.`, { exact: false })).toBeInTheDocument();
      await user.click(screen.getAllByRole('radio')[0]);
      expect(screen.getByRole('status')).toHaveTextContent(/Correct|Not quite: it was/);
      await user.click(screen.getByRole('button', { name: i === 9 ? 'See score' : 'Next question' }));
    }
    expect(await screen.findByText(/Drill finished: \d+ of 10 correct/)).toBeInTheDocument();
    await waitFor(async () => expect((await getAttempts('pinyin-drill')).length).toBe(1));
    expect((await getAttempts('pinyin-drill'))[0].max).toBe(10);
  });
});

describe('audio controls', () => {
  it('slow button uses the learner’s slow-rate setting; normal uses 1×', async () => {
    mockSpeech([{ lang: 'zh-CN' }]);
    localStorage.setItem('mm180:prefs', JSON.stringify({ slowRate: 0.5 }));
    const user = userEvent.setup();
    render(<PrefsProvider><AudioButton text="你好" label="word" /></PrefsProvider>);
    await user.click(screen.getByRole('button', { name: 'Play word' }));
    await user.click(screen.getByRole('button', { name: 'Play word slowly' }));
    expect(spoken.map((s) => s.rate)).toEqual([1, 0.5]);
    expect(spoken.every((s) => s.lang === 'zh-CN' && s.text === '你好')).toBe(true);
  });
  it('shows an explicit unavailable message and never speaks when there is no Chinese voice', () => {
    mockSpeech([{ lang: 'en-US' }]);
    render(<PrefsProvider><AudioButton text="你好" label="word" /></PrefsProvider>);
    expect(screen.getByRole('button', { name: 'Play word' })).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('Audio unavailable');
    expect(spoken).toHaveLength(0);
  });
  it('playSequence can be cancelled', async () => {
    mockSpeech([{ lang: 'zh-CN' }]);
    const p = playSequence([{ text: 'a' }, { text: 'b' }, { text: 'c' }], 1, 20);
    await new Promise((r) => setTimeout(r, 5));
    stopAudio();
    await p;
    expect(spoken.length).toBeLessThan(3);
  });
});

describe('Recorder', () => {
  it('does not request the microphone until Record is pressed, then explains a denial', async () => {
    const getUserMedia = vi.fn().mockRejectedValue(Object.assign(new Error('no'), { name: 'NotAllowedError' }));
    vi.stubGlobal('MediaRecorder', class {});
    Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia }, configurable: true });
    const user = userEvent.setup();
    render(<Recorder />);
    expect(getUserMedia).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: /Record/ }));
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(await screen.findByRole('alert')).toHaveTextContent('Microphone access was blocked');
    expect(screen.getByText(/not scored/)).toBeInTheDocument();
  });
  it('records, offers playback, and can delete the recording', async () => {
    const track = { stop: vi.fn() };
    class MR {
      static instances: MR[] = [];
      state = 'inactive'; mimeType = 'audio/webm'; ondataavailable?: (e: { data: Blob }) => void; onstop?: () => void;
      constructor() { MR.instances.push(this); }
      start() { this.state = 'recording'; }
      stop() { this.state = 'inactive'; this.ondataavailable?.({ data: new Blob(['x']) }); this.onstop?.(); }
    }
    vi.stubGlobal('MediaRecorder', MR);
    URL.createObjectURL = vi.fn(() => 'blob:mock'); URL.revokeObjectURL = vi.fn();
    Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia: vi.fn().mockResolvedValue({ getTracks: () => [track] }) }, configurable: true });
    const user = userEvent.setup();
    render(<Recorder />);
    await user.click(screen.getByRole('button', { name: 'Record' }));
    expect(await screen.findByRole('button', { name: /Stop recording/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Stop recording/ }));
    expect(await screen.findByLabelText('Your recording')).toHaveAttribute('src', 'blob:mock');
    expect(track.stop).toHaveBeenCalled(); // microphone released
    await user.click(screen.getByRole('button', { name: /Delete recording/ }));
    expect(screen.queryByLabelText('Your recording')).toBeNull();
  });
  it('reports an unsupported browser', async () => {
    vi.stubGlobal('MediaRecorder', undefined);
    Object.defineProperty(navigator, 'mediaDevices', { value: undefined, configurable: true });
    const user = userEvent.setup();
    render(<Recorder />);
    await user.click(screen.getByRole('button', { name: 'Record' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('cannot record audio');
  });
});
