import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l36';
// Lesson 36: 단정한 모습이 좋아 보여요 (work dress; grammar: -아/어 보이다, -게).
export const l36: Lesson = {
  id: U, unit: 36,
  objectives: ['Talk about work clothes and a neat appearance', 'Say how something looks with -아/어 보이다', 'Make an adverb from an adjective with -게'],
  vocabulary: [
    vocab(U, 1, '모습', 'moseup', 'চেহারা / রূপ', 'appearance, look', 'Appearance', ['모습이 좋아요.', 'চেহারা ভালো।', 'The appearance is good.']),
    vocab(U, 2, '단정하다', 'danjeonghada', 'পরিপাটি হওয়া', 'to be neat and tidy', 'Appearance', ['복장이 단정해요.', 'পোশাক পরিপাটি।', 'The clothes are neat.']),
    vocab(U, 3, '복장', 'bokjang', 'পোশাক', 'attire', 'Appearance', ['복장을 확인해요.', 'পোশাক দেখি।', 'I check the attire.']),
    vocab(U, 4, '작업복', 'jageopbok', 'কাজের পোশাক', 'work clothes', 'Work', ['작업복을 입어요.', 'কাজের পোশাক পরি।', 'I wear work clothes.']),
    vocab(U, 5, '안전화', 'anjeonhwa', 'সেফটি জুতা', 'safety shoes', 'Work', ['안전화를 신어요.', 'সেফটি জুতা পরি।', 'I wear safety shoes.']),
    vocab(U, 6, '모자', 'moja', 'টুপি', 'hat, cap', 'Work', ['모자가 있어요.', 'টুপি আছে।', 'There is a cap.']),
    vocab(U, 7, '장갑', 'janggap', 'গ্লাভস', 'gloves', 'Work', ['장갑이 있어요.', 'গ্লাভস আছে।', 'There are gloves.']),
    vocab(U, 8, '입다', 'ipda', 'পরা (কাপড়)', 'to wear (clothes)', 'Verbs', ['작업복을 입어요.', 'কাজের পোশাক পরি।', 'I wear work clothes.']),
    vocab(U, 9, '신다', 'sinda', 'পরা (জুতা)', 'to wear (shoes)', 'Verbs', ['안전화를 신어요.', 'সেফটি জুতা পরি।', 'I wear safety shoes.']),
    vocab(U, 10, '어울리다', 'eoullida', 'মানানো', 'to suit, to match', 'Verbs', ['모자가 잘 어울리고 편해요.', 'টুপি ভালো মানায় আর আরামদায়ক।', 'The cap suits you and is comfortable.']),
    vocab(U, 11, '편하다', 'pyeonhada', 'আরামদায়ক হওয়া', 'to be comfortable', 'States', ['옷이 편해요.', 'কাপড় আরামদায়ক।', 'The clothes are comfortable.']),
    vocab(U, 12, '짧다', 'jjalpda', 'ছোট হওয়া', 'to be short', 'States', ['머리가 짧아요.', 'চুল ছোট।', 'The hair is short.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Looks like: -아/어 보이다', form: 'Adjective stem + 아 보이다 (ㅏ or ㅗ) / 어 보이다 (other); 하다 → 해 보이다',
      bn: 'দেখতে কেমন লাগে: "...দেখায়"। বিশেষণের মূলে ㅏ বা ㅗ হলে 아 보여요 (좋다 → 좋아 보여요), অন্যথায় 어 보여요, 하다 → 해 보여요 (단정해 보여요)।',
      en: 'Says how something looks: "looks ...". Use 아 보여요 after ㅏ or ㅗ (좋다 → 좋아 보여요), otherwise 어 보여요; 하다 gives 해 보여요 (단정해 보여요). It is used with adjectives.',
      whenToUse: 'Commenting on appearance, tidiness and mood.',
      examples: [
        { ko: '단정한 모습이 좋아 보여요.', bn: 'পরিপাটি চেহারা ভালো দেখায়।', en: 'A neat appearance looks good.', kind: 'positive' },
        { ko: '작업복이 편해 보여요.', bn: 'কাজের পোশাক আরামদায়ক দেখায়।', en: 'The work clothes look comfortable.', kind: 'positive' },
        { ko: '오늘 피곤해 보여요.', bn: 'আজ আপনাকে ক্লান্ত দেখাচ্ছে।', en: 'You look tired today.', kind: 'positive' },
      ],
      commonMistakes: ['Using it with a verb: 먹어 보여요 is wrong; use it with adjectives.', 'Confusing it with -아/어 보다 (to try): 보이다 means "look/seem".'],
    }),
    grammar(U, 2, {
      name: 'Adverb: -게', form: 'Adjective stem + 게',
      bn: 'বিশেষণকে ক্রিয়ার বিশেষণ বানায়: "...ভাবে"। মূলের পরে 게, স্বর বা ব্যঞ্জন যাই হোক। 단정하다 → 단정하게, 짧다 → 짧게।',
      en: 'Turns an adjective into an adverb: "in a ... way". Add 게 directly to the stem: 단정하다 → 단정하게, 짧다 → 짧게.',
      whenToUse: 'Saying how something is done.',
      examples: [
        { ko: '단정하게 입어요.', bn: 'পরিপাটি করে পরি।', en: 'I dress neatly.', kind: 'positive' },
        { ko: '머리를 짧게 해요.', bn: 'চুল ছোট করে রাখি।', en: 'I keep my hair short.', kind: 'positive' },
        { ko: '편하게 앉으세요.', bn: 'আরাম করে বসুন।', en: 'Please sit comfortably.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 단정해게: attach 게 to the stem 단정하.', 'Using the adjective as it is: 단정해요 입어요 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Neat clothes', lines: [
      { speaker: 'A', ko: '오늘 복장이 단정해 보여요.', bn: 'আজ আপনার পোশাক পরিপাটি দেখাচ্ছে।', en: 'Your clothes look neat today.' },
      { speaker: 'B', ko: '네, 작업복을 깨끗하게 입었어요.', bn: 'হ্যাঁ, কাজের পোশাক পরিষ্কার করে পরেছি।', en: 'Yes, I put on clean work clothes.' },
      { speaker: 'A', ko: '안전화도 신었어요?', bn: 'সেফটি জুতাও পরেছেন?', en: 'Did you put on safety shoes too?' },
      { speaker: 'B', ko: '네, 편해요.', bn: 'হ্যাঁ, আরামদায়ক।', en: 'Yes, they are comfortable.' },
    ] },
    { id: 'd2', title: 'A good impression', lines: [
      { speaker: 'A', ko: '단정한 모습이 중요해요.', bn: 'পরিপাটি চেহারা গুরুত্বপূর্ণ।', en: 'A neat appearance is important.' },
      { speaker: 'B', ko: '네, 좋아 보여요.', bn: 'হ্যাঁ, ভালো দেখায়।', en: 'Yes, it looks good.' },
      { speaker: 'A', ko: '머리도 짧게 했어요.', bn: 'চুলও ছোট করেছি।', en: 'I also cut my hair short.' },
      { speaker: 'B', ko: '잘 어울려요.', bn: 'ভালো মানিয়েছে।', en: 'It suits you.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '복장 = ?', ['পোশাক', 'চেহারা', 'টুপি', 'গ্লাভস'], 0, '복장 মানে "পোশাক"; 모습 মানে "চেহারা"।', '복장 is "attire"; 모습 is "appearance".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "safety shoes".', ['안전화', '작업복', '장갑', '모자'], 0, '안전화 মানে "সেফটি জুতা"।', '안전화 means "safety shoes".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to be neat and tidy".', ['편하다', '짧다', '단정하다', '어울리다'], 2, '단정하다 মানে "পরিপাটি হওয়া"।', '단정하다 means "to be neat and tidy".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '좋다 → "looks good"', ['좋아 보여요', '좋어 보여요', '좋 보여요', '좋은 보여요'], 0, '좋-এর স্বর ㅗ, তাই 아 보이다।', '좋 has ㅗ, so 아 보이다.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '편하다 → "looks comfortable"', ['편해 보여요', '편하아 보여요', '편한 보여요', '편하어 보여요'], 0, 'সঠিক রূপ: 하다 → 해 보여요।', '하다 becomes 해 보여요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '단정하다 → "to dress neatly"', ['단정하게 입어요', '단정해게 입어요', '단정한 입어요', '단정하고 입어요 게'], 0, '게 সরাসরি মূলের পরে।', '게 attaches straight to the stem.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '짧다 → "to keep short"', ['짧게', '짧은게', '짧아게', '짧는게'], 0, 'সঠিক রূপ: 짧 + 게।', '짧 plus 게.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 오늘 복장이 단정해 보여요.\nB: 네, 작업복을 깨끗하게 입었어요.\nWhat does A say?', ['the clothes look neat', 'the shoes are old', 'the hat is new', 'the work is hard'], 0, '단정해 보여요 = পরিপাটি দেখায়।', '단정해 보여요 means "looks neat".'),
  ],
};
