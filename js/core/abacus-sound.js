/** Tiny synthesized sounds for the Abacus Simulator (Web Audio, no audio files). Silent if unsupported. */
let ctx = null;

function audio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone({ from, to = from, dur = 0.06, type = 'triangle', gain = 0.07, delay = 0 }) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t0);
  osc.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

/** Wooden "clack" when a bead lands. */
export const click = () => tone({ from: 1100, to: 380, dur: 0.05, type: 'triangle', gain: 0.09 });
export const good = () => {
  tone({ from: 660, dur: 0.12, type: 'sine', gain: 0.07 });
  tone({ from: 880, dur: 0.18, type: 'sine', gain: 0.07, delay: 0.11 });
};
export const bad = () => tone({ from: 220, to: 150, dur: 0.22, type: 'sawtooth', gain: 0.05 });
