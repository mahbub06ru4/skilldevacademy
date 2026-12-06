// Authoring helpers for lesson sources. Output is expanded to JSON by scripts/build-lessons.ts.
export const b = (en, bn) => ({ en, bn });
export const SOURCE = 'src-authored-mm180';

export const vocab = (id, text, reading, tones, en, bn, bnPron, category, ex) => ({
  id, text, reading, en, bn, bnPron, category, audioId: null,
  example: { text: ex[0], reading: ex[1], en: ex[2], bn: ex[3], audioId: null },
  sourceId: SOURCE, verification: 'needs-review', extra: { tones },
});

export const mcq = (id, skill, prompt, options, answer, explanation, audioText) => ({
  id, kind: 'mcq', skill, prompt, ...(audioText ? { audioText } : {}), options, answer: [answer], explanation,
});
export const typed = (id, skill, prompt, answer, explanation) => ({ id, kind: 'typed', skill, prompt, answer, explanation });
export const order = (id, skill, prompt, tokens, answer, explanation) => ({ id, kind: 'order', skill, prompt, tokens, answer, explanation });

export const base = { reviewStatus: 'needs-review', completion: { assessmentPassPct: 70, exercisePassPct: 60 } };
export const ex = (id, v) => ({ id, text: v.example.text, reading: v.example.reading, en: v.example.en, bn: v.example.bn, audioId: null });
