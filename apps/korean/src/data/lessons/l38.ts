import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l38';
// Lesson 38: 일할 맛이 나요 (the working atmosphere; grammar: -는/-(으)ㄴ 편이다, -다고 하다).
export const l38: Lesson = {
  id: U, unit: 38,
  objectives: ['Describe your workplace and your colleagues', 'Say "tend to be" with -는/-(으)ㄴ 편이다', 'Report what someone said with -다고 하다'],
  vocabulary: [
    vocab(U, 1, '분위기', 'bunwigi', 'পরিবেশ', 'atmosphere', 'Workplace', ['분위기가 좋아요.', 'পরিবেশ ভালো।', 'The atmosphere is good.']),
    vocab(U, 2, '동료', 'dongnyo', 'সহকর্মী', 'colleague', 'People', ['동료가 친절해요.', 'সহকর্মী বন্ধুসুলভ।', 'My colleague is kind.']),
    vocab(U, 3, '선배', 'seonbae', 'সিনিয়র', 'senior (at work or school)', 'People', ['선배가 도와줘요.', 'সিনিয়র সাহায্য করেন।', 'My senior helps me.']),
    vocab(U, 4, '근무하다', 'geunmuhada', 'কর্মরত থাকা', 'to work (at a place)', 'Workplace', ['공장에서 근무해요.', 'কারখানায় কাজ করি।', 'I work at a factory.']),
    vocab(U, 5, '대우', 'daeu', 'ব্যবহার / সুবিধা', 'treatment, pay and conditions', 'Workplace', ['대우가 좋아요.', 'সুবিধা ভালো।', 'The conditions are good.']),
    vocab(U, 6, '만족하다', 'manjokhada', 'সন্তুষ্ট হওয়া', 'to be satisfied', 'Feelings', ['일에 만족해요.', 'কাজে সন্তুষ্ট।', 'I am satisfied with the work.']),
    vocab(U, 7, '힘들다', 'himdeulda', 'কঠিন / কষ্টকর হওয়া', 'to be hard, tiring', 'States', ['일이 힘들고 바빠요.', 'কাজ কঠিন আর ব্যস্ত।', 'The work is hard and busy.']),
    vocab(U, 8, '보람', 'boram', 'সার্থকতা', 'sense of worth', 'Feelings', ['보람이 있어요.', 'সার্থকতা আছে।', 'It feels worthwhile.']),
    vocab(U, 9, '야근', 'yageun', 'রাতের / অতিরিক্ত কাজ', 'overtime work', 'Workplace', ['야근을 해요.', 'ওভারটাইম করি।', 'I work overtime.']),
    vocab(U, 10, '휴일', 'hyuil', 'ছুটির দিন', 'day off, holiday', 'Time', ['휴일에 쉬어요.', 'ছুটির দিনে বিশ্রাম নিই।', 'I rest on my day off.']),
    vocab(U, 11, '익숙하다', 'iksukhada', 'অভ্যস্ত হওয়া', 'to be used to', 'States', ['일이 익숙해요.', 'কাজে অভ্যস্ত।', 'I am used to the work.']),
    vocab(U, 12, '열심히', 'yeolsimhi', 'মন দিয়ে', 'diligently', 'Adverbs', ['열심히 일해요.', 'মন দিয়ে কাজ করি।', 'I work hard.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Tend to be: -는/-(으)ㄴ 편이다', form: 'Verb stem + 는 편이에요; adjective stem + ㄴ/은 편이에요',
      bn: 'সাধারণভাবে এমন: "...হওয়ার দিকে"। ক্রিয়ার মূলে 는 편이에요 (일찍 일어나다 → 일어나는 편이에요), বিশেষণের মূলে ㄴ 편이에요 (바쁘다 → 바쁜 편이에요) বা 은 편이에요 (많다 → 많은 편이에요)।',
      en: 'Says that something is generally so, not extreme: "tend to be". Verbs take 는 편이에요 (일어나는 편이에요); vowel adjectives take ㄴ 편이에요 (바쁜 편이에요); consonant adjectives take 은 편이에요 (많은 편이에요).',
      whenToUse: 'Describing your job and habits in a balanced way.',
      examples: [
        { ko: '분위기가 좋은 편이에요.', bn: 'পরিবেশ মোটামুটি ভালো।', en: 'The atmosphere is rather good.', kind: 'positive' },
        { ko: '저는 일찍 일어나는 편이에요.', bn: 'আমি সাধারণত তাড়াতাড়ি উঠি।', en: 'I tend to get up early.', kind: 'positive' },
        { ko: '야근이 많은 편이에요.', bn: 'ওভারটাইম বেশি হয়।', en: 'There is quite a lot of overtime.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 좋ㄴ 편이에요: 좋 ends in a consonant, so 좋은 편이에요.', 'Using it for a single event: it describes a general tendency.'],
    }),
    grammar(U, 2, {
      name: 'Reporting: -다고 하다', form: 'Adjective stem + 다고 해요; verb stem + ㄴ다/는다고 해요; noun + (이)라고 해요',
      bn: 'অন্যের কথা জানানো: "...বলে"। বিশেষণের মূলে 다고 해요 (바쁘다 → 바쁘다고 해요), ক্রিয়ায় স্বরে শেষ হলে ㄴ다고 (가다 → 간다고), ব্যঞ্জনে শেষ হলে 는다고 (먹다 → 먹는다고)। বিশেষ্যের পরে 라고/이라고 해요।',
      en: 'Reports what someone said: "says that ...". Adjectives take 다고 해요; verbs take ㄴ다고 after a vowel (간다고) or 는다고 after a consonant (먹는다고); nouns take 라고 (vowel) or 이라고 (consonant) 해요.',
      whenToUse: 'Passing on what a colleague or boss said.',
      examples: [
        { ko: '동료가 일이 힘들다고 해요.', bn: 'সহকর্মী বলে কাজ কঠিন।', en: 'My colleague says the work is hard.', kind: 'positive' },
        { ko: '선배가 내일 쉰다고 해요.', bn: 'সিনিয়র বলেন আগামীকাল ছুটি নেবেন।', en: 'My senior says he will rest tomorrow.', kind: 'positive' },
        { ko: '사장님이 일요일은 휴일이라고 해요.', bn: 'বস বলেন রবিবার ছুটির দিন।', en: 'The boss says Sunday is a day off.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 먹다고 해요: a verb ending in a consonant needs 는다고 (먹는다고).', 'Writing 휴일다고: a noun takes (이)라고 (휴일이라고).'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'The workplace', lines: [
      { speaker: 'A', ko: '회사 분위기가 어때요?', bn: 'কোম্পানির পরিবেশ কেমন?', en: 'What is the company atmosphere like?' },
      { speaker: 'B', ko: '좋은 편이에요. 일할 맛이 나요.', bn: 'মোটামুটি ভালো। কাজ করতে ভালো লাগে।', en: 'It is rather good. I enjoy working.' },
      { speaker: 'A', ko: '야근도 많아요?', bn: 'ওভারটাইমও বেশি?', en: 'Is there a lot of overtime too?' },
      { speaker: 'B', ko: '많은 편이에요.', bn: 'মোটামুটি বেশি।', en: 'Quite a lot.' },
    ] },
    { id: 'd2', title: 'What they said', lines: [
      { speaker: 'A', ko: '동료가 뭐라고 해요?', bn: 'সহকর্মী কী বলে?', en: 'What does your colleague say?' },
      { speaker: 'B', ko: '일이 힘들다고 해요.', bn: 'বলে কাজ কঠিন।', en: 'He says the work is hard.' },
      { speaker: 'A', ko: '선배는요?', bn: 'আর সিনিয়র?', en: 'And your senior?' },
      { speaker: 'B', ko: '내일 쉰다고 해요.', bn: 'বলেন আগামীকাল ছুটি নেবেন।', en: 'He says he will rest tomorrow.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '동료 = ?', ['সহকর্মী', 'সিনিয়র', 'বস', 'বন্ধু'], 0, '동료 মানে "সহকর্মী"; 선배 মানে "সিনিয়র"।', '동료 is "colleague"; 선배 is "senior".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "overtime work".', ['휴일', '야근', '보람', '분위기'], 1, '야근 মানে "ওভারটাইম"।', '야근 means "overtime work".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to be satisfied".', ['익숙하다', '힘들다', '만족하다', '근무하다'], 2, '만족하다 মানে "সন্তুষ্ট হওয়া"।', '만족하다 means "to be satisfied".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '많다 → "quite a lot"', ['많은 편이에요', '많ㄴ 편이에요', '많는 편이에요', '많 편이에요'], 0, '많 ব্যঞ্জনে শেষ বিশেষণ, তাই 은।', '많 is a consonant-final adjective, so 은.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '일어나다 → "I tend to get up (early)."', ['일어나는 편이에요', '일어난 편이에요', '일어나은 편이에요', '일어날 편이에요'], 0, 'ক্রিয়া: মূল + 는 편이에요।', 'Verb: stem + 는 편이에요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '힘들다 → "says it is hard"', ['힘들다고 해요', '힘든다고 해요', '힘들는다고 해요', '힘들어고 해요'], 0, 'বিশেষণ: মূল + 다고 해요।', 'Adjective: stem + 다고 해요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '먹다 → "says he eats"', ['먹는다고 해요', '먹다고 해요', '먹ㄴ다고 해요', '먹은다고 해요'], 0, 'ক্রিয়া, ব্যঞ্জনে শেষ: 는다고।', 'Verb ending in a consonant: 는다고.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 동료가 뭐라고 해요?\nB: 일이 힘들다고 해요.\nWhat does the colleague say?', ['the work is hard', 'the pay is good', 'he is leaving', 'he is happy'], 0, '힘들다고 해요 = বলে কঠিন।', '힘들다고 해요 means "says it is hard".'),
  ],
};
