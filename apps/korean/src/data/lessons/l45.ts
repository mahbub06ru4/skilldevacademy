import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l45';
// Lesson 45: 호미를 챙겼는데요 (farm work; grammar: -는데요, -기 전에).
export const l45: Lesson = {
  id: U, unit: 45,
  objectives: ['Talk about farm work and what to bring', 'Soften a statement with -는데요', 'Say "before doing" with -기 전에'],
  vocabulary: [
    vocab(U, 1, '호미', 'homi', 'খুরপি (ছোট হাতের কোদাল)', 'hoe, hand hoe', 'Farm', ['호미가 있어요.', 'খুরপি আছে।', 'There is a hoe.']),
    vocab(U, 2, '농장', 'nongjang', 'খামার', 'farm', 'Farm', ['농장에서 일해요.', 'খামারে কাজ করি।', 'I work on a farm.']),
    vocab(U, 3, '밭', 'bat', 'ক্ষেত', 'field', 'Farm', ['밭에 가요.', 'ক্ষেতে যাই।', 'I go to the field.']),
    vocab(U, 4, '씨앗', 'ssiat', 'বীজ', 'seed', 'Farm', ['씨앗을 사요.', 'বীজ কিনি।', 'I buy seeds.']),
    vocab(U, 5, '심다', 'simda', 'রোপণ করা', 'to plant', 'Verbs', ['씨앗을 심어요.', 'বীজ বপন করি।', 'I plant seeds.']),
    vocab(U, 6, '비료', 'biryo', 'সার', 'fertiliser', 'Farm', ['비료가 있어요.', 'সার আছে।', 'There is fertiliser.']),
    vocab(U, 7, '수확하다', 'suhwakhada', 'ফসল তোলা', 'to harvest', 'Farm', ['가을에 수확해요.', 'শরতে ফসল তুলি।', 'I harvest in autumn.']),
    vocab(U, 8, '챙기다', 'chaenggida', 'গুছিয়ে নেওয়া', 'to pack, to take along', 'Verbs', ['호미를 챙기고 가요.', 'খুরপি নিয়ে যাই।', 'I take the hoe and go.']),
    vocab(U, 9, '준비물', 'junbimul', 'প্রস্তুতির জিনিস', 'things to prepare', 'Farm', ['준비물이 있어요.', 'প্রস্তুতির জিনিস আছে।', 'There are things to prepare.']),
    vocab(U, 10, '장화', 'janghwa', 'গামবুট', 'rubber boots', 'Farm', ['장화를 신어요.', 'গামবুট পরি।', 'I wear rubber boots.']),
    vocab(U, 11, '부족하다', 'bujokhada', 'কম পড়া', 'to be insufficient', 'States', ['비료가 부족해요.', 'সার কম পড়েছে।', 'There is not enough fertiliser.']),
    vocab(U, 12, '빠뜨리다', 'ppatteurida', 'বাদ দেওয়া / ভুলে ফেলে আসা', 'to leave out, to forget to bring', 'Verbs', ['준비물을 빠뜨리면 안 돼요.', 'প্রস্তুতির জিনিস ভুলে যাওয়া চলবে না।', 'You must not leave things out.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Softening: -는데요', form: 'Verb stem + 는데요; adjective stem + ㄴ/은데요; past: -았/었는데요',
      bn: 'কথা নরম করা বা শেষ না করা: "...কিন্তু / ...তো"। ক্রিয়ায় 는데요, বিশেষণে ㄴ데요 (바쁜데요) বা 은데요 (부족한데요; 좋은데요)। অতীতে 았/었는데요 (챙겼는데요)। শ্রোতার উত্তরের জায়গা রাখে।',
      en: 'Softens a statement, leaving room for the listener to reply: "..., but ...". Verbs take 는데요; vowel adjectives take ㄴ데요 (바쁜데요); consonant adjectives take 은데요 (좋은데요). For the past use 았/었는데요 (챙겼는데요).',
      whenToUse: 'Making a polite correction, a request or a complaint.',
      examples: [
        { ko: '호미를 챙겼는데요.', bn: 'খুরপি নিয়েছি তো...', en: 'I packed a hoe, but...', kind: 'positive' },
        { ko: '비료가 부족한데요.', bn: 'সার কম পড়েছে তো...', en: 'There is not enough fertiliser, though.', kind: 'positive' },
        { ko: '지금 가고 싶은데요.', bn: 'এখন যেতে চাই, তবে...', en: 'I would like to go now, but...', kind: 'positive' },
      ],
      commonMistakes: ['Writing 부족하은데요: 하다 adjectives take ㄴ: 부족한데요.', 'Dropping 요 with a boss: keep it polite.'],
    }),
    grammar(U, 2, {
      name: 'Before: -기 전에', form: 'Verb stem + 기 전에; noun + 전에',
      bn: '"...করার আগে": ক্রিয়ার মূলের পরে 기 전에, বিশেষ্যের পরে শুধু 전에 (식사 전에)। বাক্যের পরের কাজ আগে হয়।',
      en: 'Means "before doing ...". Add 기 전에 to the verb stem, or just 전에 after a noun (식사 전에). The action in the main clause comes first.',
      whenToUse: 'Giving the order of steps at work.',
      examples: [
        { ko: '일하기 전에 장화를 신어요.', bn: 'কাজের আগে গামবুট পরি।', en: 'I put on boots before working.', kind: 'positive' },
        { ko: '씨앗을 심기 전에 밭을 확인해요.', bn: 'বীজ বপনের আগে ক্ষেত দেখি।', en: 'I check the field before planting seeds.', kind: 'positive' },
        { ko: '식사 전에 손을 씻어요.', bn: 'খাওয়ার আগে হাত ধুই।', en: 'I wash my hands before a meal.', kind: 'positive' },
      ],
      commonMistakes: ['Putting a past tense before 기: 일했기 전에 is wrong.', 'Writing 일하는 전에: it is 일하기 전에.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Going to the field', lines: [
      { speaker: 'A', ko: '호미를 챙겼어요?', bn: 'খুরপি নিয়েছেন?', en: 'Did you pack the hoe?' },
      { speaker: 'B', ko: '네, 챙겼는데요.', bn: 'হ্যাঁ, নিয়েছি তো...', en: 'Yes, I did...' },
      { speaker: 'A', ko: '장화는요?', bn: 'গামবুট?', en: 'And the boots?' },
      { speaker: 'B', ko: '아, 빠뜨렸어요.', bn: 'ওহ, ভুলে গেছি।', en: 'Oh, I forgot them.' },
    ] },
    { id: 'd2', title: 'Before planting', lines: [
      { speaker: 'A', ko: '씨앗을 심기 전에 비료를 확인해요.', bn: 'বীজ বপনের আগে সার দেখি।', en: 'I check the fertiliser before planting seeds.' },
      { speaker: 'B', ko: '비료가 부족한데요.', bn: 'সার কম পড়েছে তো...', en: 'There is not enough fertiliser, though.' },
      { speaker: 'A', ko: '그럼 사러 가요.', bn: 'তাহলে কিনতে যাই।', en: 'Then let us go and buy some.' },
      { speaker: 'B', ko: '네, 같이 가요.', bn: 'হ্যাঁ, একসাথে যাই।', en: 'Yes, let us go together.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '씨앗 = ?', ['বীজ', 'সার', 'ক্ষেত', 'খামার'], 0, '씨앗 মানে "বীজ"; 비료 মানে "সার"।', '씨앗 is "seed"; 비료 is "fertiliser".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "field".', ['밭', '농장', '호미', '장화'], 0, '밭 মানে "ক্ষেত"; 농장 খামার।', '밭 is "field"; 농장 is "farm".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to plant".', ['수확하다', '심다', '챙기다', '부족하다'], 1, '심다 মানে "রোপণ করা"।', '심다 means "to plant".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '챙기다 (past) → "I packed it, but..."', ['챙겼는데요', '챙긴데요', '챙기는데요', '챙길데요'], 0, 'অতীত: 았/었는데요 → 챙겼는데요।', 'Past: 챙겼는데요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '부족하다 → "not enough, though"', ['부족한데요', '부족하는데요', '부족하은데요', '부족해는데요'], 0, 'বিশেষণ, স্বরে শেষ: ㄴ데요।', 'Adjective ending in a vowel: ㄴ데요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '일하다 → "before working"', ['일하기 전에', '일한 전에', '일하는 전에', '일할 전에'], 0, 'মূল + 기 전에।', 'Stem + 기 전에.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '식사 → "before a meal"', ['식사 전에', '식사에 전에', '식사는 전에', '식사기 전에'], 0, 'বিশেষ্যের পরে শুধু 전에।', 'After a noun, just 전에.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 호미를 챙겼어요?\nB: 네, 챙겼는데요.\nDid B pack the hoe?', ['yes', 'no', 'not sure', 'B forgot'], 0, '챙겼는데요 = হ্যাঁ, নিয়েছি।', '챙겼는데요 means B did pack it.'),
  ],
};
