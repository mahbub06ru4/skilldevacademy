import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l44';
// Lesson 44: 페인트 작업을 했거든요 (painting work; grammar: -거든요, -아지다/어지다).
export const l44: Lesson = {
  id: U, unit: 44,
  objectives: ['Talk about painting work and its safety', 'Explain a reason gently with -거든요', 'Say "become" with -아지다/어지다'],
  vocabulary: [
    vocab(U, 1, '페인트', 'peinteu', 'রং (পেইন্ট)', 'paint', 'Painting', ['페인트를 사요.', 'রং কিনি।', 'I buy paint.']),
    vocab(U, 2, '작업', 'jageop', 'কাজ', 'work, task', 'Painting', ['작업을 해요.', 'কাজ করি।', 'I do the work.']),
    vocab(U, 3, '붓', 'but', 'ব্রাশ', 'brush', 'Painting', ['붓을 씻어요.', 'ব্রাশ ধুই।', 'I wash the brush.']),
    vocab(U, 4, '벽', 'byeok', 'দেয়াল', 'wall', 'Painting', ['벽을 칠해요.', 'দেয়ালে রং করি।', 'I paint the wall.']),
    vocab(U, 5, '색', 'saek', 'রং', 'colour', 'Painting', ['색이 좋아요.', 'রং ভালো।', 'The colour is good.']),
    vocab(U, 6, '칠하다', 'chilhada', 'রং করা', 'to paint, to coat', 'Painting', ['벽을 칠해요.', 'দেয়ালে রং করি।', 'I paint the wall.']),
    vocab(U, 7, '마르다', 'mareuda', 'শুকানো', 'to dry', 'Painting', ['페인트가 마르고 있어요.', 'রং শুকাচ্ছে।', 'The paint is drying.']),
    vocab(U, 8, '냄새', 'naemsae', 'গন্ধ', 'smell', 'Painting', ['냄새가 나요.', 'গন্ধ আসছে।', 'There is a smell.']),
    vocab(U, 9, '환기하다', 'hwangihada', 'বাতাস চলাচল করানো', 'to ventilate', 'Safety', ['창문을 열고 환기해요.', 'জানালা খুলে বাতাস আসতে দিই।', 'I open the window and ventilate.']),
    vocab(U, 10, '마스크', 'maseukeu', 'মাস্ক', 'mask', 'Safety', ['마스크가 있어요.', 'মাস্ক আছে।', 'There is a mask.']),
    vocab(U, 11, '밝다', 'bakda', 'উজ্জ্বল হওয়া', 'to be bright', 'States', ['색이 밝아요.', 'রং উজ্জ্বল।', 'The colour is bright.']),
    vocab(U, 12, '오래', 'orae', 'অনেকক্ষণ', 'for a long time', 'Adverbs', ['오래 걸려요.', 'অনেকক্ষণ লাগে।', 'It takes a long time.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'You see, ...: -거든요', form: 'Stem + 거든요; past: -았/었거든요',
      bn: 'কারণ বা পটভূমি নরমভাবে জানানো: "...কিনা / ...তো"। মূলের পরে 거든요। অতীতের কারণে 았/었거든요 (했거든요)। আগের কথার ব্যাখ্যা হিসেবে আসে।',
      en: 'Gently gives the reason or background for what was just said: "because, you see". Add 거든요 to the stem; for a past reason use 았/었거든요 (했거든요).',
      whenToUse: 'Explaining why you are tired, late or cautious.',
      examples: [
        { ko: '피곤해요. 페인트 작업을 했거든요.', bn: 'ক্লান্ত। রংয়ের কাজ করেছি কিনা।', en: 'I am tired. I did paint work, you see.', kind: 'positive' },
        { ko: '창문을 열어요. 냄새가 나거든요.', bn: 'জানালা খুলি। গন্ধ আসছে কিনা।', en: 'I open the window. There is a smell, you see.', kind: 'positive' },
        { ko: '오늘은 바쁘거든요.', bn: 'আজ ব্যস্ত কিনা।', en: 'I am busy today, you see.', kind: 'positive' },
      ],
      commonMistakes: ['Using it to start a conversation: it explains what came before.', 'Writing 했거든: keep the polite ending 했거든요.'],
    }),
    grammar(U, 2, {
      name: 'Becoming: -아지다/어지다', form: 'Adjective stem + 아지다 (ㅏ or ㅗ) / 어지다 (other); 하다 → 해지다',
      bn: 'অবস্থার পরিবর্তন: "...হয়ে যাওয়া"। বিশেষণের মূলে ㅏ বা ㅗ হলে 아지다 (밝다 → 밝아져요), অন্যথায় 어지다, 하다 → 해지다 (깨끗해져요)।',
      en: 'Means "become": add 아지다 after ㅏ or ㅗ (밝다 → 밝아져요), otherwise 어지다; 하다 gives 해지다 (깨끗해져요). It is used with adjectives.',
      whenToUse: 'Describing how a wall, a room or you change.',
      examples: [
        { ko: '벽이 밝아져요.', bn: 'দেয়াল উজ্জ্বল হয়।', en: 'The wall becomes bright.', kind: 'positive' },
        { ko: '페인트를 칠하면 깨끗해져요.', bn: 'রং করলে পরিষ্কার হয়ে যায়।', en: 'With paint it becomes clean.', kind: 'positive' },
        { ko: '날씨가 좋아져요.', bn: 'আবহাওয়া ভালো হচ্ছে।', en: 'The weather gets better.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 밝어져요: 밝 has ㅏ, so 밝아져요.', 'Using it with a verb: 먹어져요 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'After painting', lines: [
      { speaker: 'A', ko: '왜 피곤해요?', bn: 'কেন ক্লান্ত?', en: 'Why are you tired?' },
      { speaker: 'B', ko: '페인트 작업을 했거든요.', bn: 'রংয়ের কাজ করেছি কিনা।', en: 'I did paint work, you see.' },
      { speaker: 'A', ko: '냄새가 나요. 환기하세요.', bn: 'গন্ধ আসছে। বাতাস চলাচল করান।', en: 'There is a smell. Please ventilate.' },
      { speaker: 'B', ko: '네, 창문을 열게요.', bn: 'হ্যাঁ, জানালা খুলছি।', en: 'Yes, I will open the window.' },
    ] },
    { id: 'd2', title: 'A brighter wall', lines: [
      { speaker: 'A', ko: '벽이 밝아졌어요.', bn: 'দেয়াল উজ্জ্বল হয়েছে।', en: 'The wall has become brighter.' },
      { speaker: 'B', ko: '네, 색이 좋아요.', bn: 'হ্যাঁ, রং ভালো।', en: 'Yes, the colour is good.' },
      { speaker: 'A', ko: '페인트가 마르고 있어요.', bn: 'রং শুকাচ্ছে।', en: 'The paint is drying.' },
      { speaker: 'B', ko: '오래 걸리거든요.', bn: 'অনেকক্ষণ লাগে কিনা।', en: 'It takes a long time, you see.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '냄새 = ?', ['গন্ধ', 'রং', 'দেয়াল', 'ব্রাশ'], 0, '냄새 মানে "গন্ধ"।', '냄새 means "smell".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "wall".', ['벽', '붓', '색', '작업'], 0, '벽 মানে "দেয়াল"।', '벽 means "wall".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to dry".', ['칠하다', '마르다', '환기하다', '밝다'], 1, '마르다 মানে "শুকানো"।', '마르다 means "to dry".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '바쁘다 → "I am busy, you see."', ['바쁘거든요', '바쁜거든요', '바빠거든요', '바쁘다거든요'], 0, '거든요 সরাসরি মূলের পরে।', '거든요 attaches directly to the stem.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '하다 → "I did it, you see."', ['했거든요', '하았거든요', '하거든요', '할거든요'], 0, 'অতীত: 하다 → 했거든요।', 'Past: 하다 becomes 했거든요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '밝다 → "becomes bright"', ['밝아져요', '밝어져요', '밝져요', '밝아요져'], 0, '밝-এর স্বর ㅏ, তাই 아지다।', '밝 has ㅏ, so 아지다.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '깨끗하다 → "becomes clean"', ['깨끗해져요', '깨끗하아져요', '깨끗한져요', '깨끗하져요'], 0, 'সঠিক রূপ: 하다 → 해지다।', '하다 becomes 해지다.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 왜 피곤해요?\nB: 페인트 작업을 했거든요.\nWhy is B tired?', ['B did paint work', 'B was sick', 'B was at a party', 'B travelled'], 0, '페인트 작업을 했거든요 = রংয়ের কাজ করেছি।', 'B did paint work.'),
  ],
};
