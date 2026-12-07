import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l35';
// Lesson 35: 한국 드라마가 재미있잖아요 (Korean pop culture; grammar: -잖아요, -는/(으)ㄴ 것 같다).
export const l35: Lesson = {
  id: U, unit: 35,
  objectives: ['Talk about Korean dramas and music', 'Remind someone of shared knowledge with -잖아요', 'Say "it seems" with -는/(으)ㄴ 것 같다'],
  vocabulary: [
    vocab(U, 1, '드라마', 'deurama', 'নাটক / সিরিজ', 'TV drama', 'Culture', ['한국 드라마를 봐요.', 'কোরিয়ান নাটক দেখি।', 'I watch Korean dramas.']),
    vocab(U, 2, '배우', 'baeu', 'অভিনেতা', 'actor', 'Culture', ['배우가 유명해요.', 'অভিনেতা বিখ্যাত।', 'The actor is famous.']),
    vocab(U, 3, '인기', 'ingi', 'জনপ্রিয়তা', 'popularity', 'Culture', ['인기가 많아요.', 'জনপ্রিয়তা বেশি।', 'It is very popular.']),
    vocab(U, 4, '이야기', 'iyagi', 'গল্প', 'story, talk', 'Culture', ['이야기가 재미있어요.', 'গল্পটি মজার।', 'The story is fun.']),
    vocab(U, 5, '자막', 'jamak', 'সাবটাইটেল', 'subtitles', 'Culture', ['자막이 있어요.', 'সাবটাইটেল আছে।', 'There are subtitles.']),
    vocab(U, 6, '대사', 'daesa', 'সংলাপ', 'lines (of a script)', 'Culture', ['대사를 외워요.', 'সংলাপ মুখস্থ করি।', 'I memorise the lines.']),
    vocab(U, 7, '주인공', 'juingong', 'প্রধান চরিত্র', 'main character', 'Culture', ['주인공이 멋있어요.', 'প্রধান চরিত্র আকর্ষণীয়।', 'The main character is cool.']),
    vocab(U, 8, '가수', 'gasu', 'গায়ক', 'singer', 'Culture', ['가수가 노래를 해요.', 'গায়ক গান গান।', 'The singer sings.']),
    vocab(U, 9, '한류', 'hallyu', 'কোরিয়ান ঢেউ', 'Korean Wave', 'Culture', ['한류가 유명해요.', 'কোরিয়ান ঢেউ বিখ্যাত।', 'The Korean Wave is famous.']),
    vocab(U, 10, '유행하다', 'yuhaenghada', 'জনপ্রিয় হওয়া / ট্রেন্ডে থাকা', 'to be in fashion', 'Culture', ['한국 노래가 유행해요.', 'কোরিয়ান গান জনপ্রিয়।', 'Korean songs are in fashion.']),
    vocab(U, 11, '웃다', 'utda', 'হাসা', 'to laugh', 'Verbs', ['드라마를 보고 웃어요.', 'নাটক দেখে হাসি।', 'I watch the drama and laugh.']),
    vocab(U, 12, '울다', 'ulda', 'কাঁদা', 'to cry', 'Verbs', ['영화를 보고 울어요.', 'সিনেমা দেখে কাঁদি।', 'I watch the movie and cry.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'You know: -잖아요', form: 'Stem + 잖아요',
      bn: 'দুজনেই জানে এমন কিছু মনে করিয়ে দেওয়া: "...তো!" / "...ই তো"। ক্রিয়া বা বিশেষণের মূলের পরে 잖아요। ভদ্র কিন্তু ঘনিষ্ঠ আলাপে।',
      en: 'Reminds the listener of something both of you know: "..., you know" / "...after all". Add 잖아요 to the stem. It sounds friendly and natural in conversation.',
      whenToUse: 'Giving a reason that the other person already knows.',
      examples: [
        { ko: '한국 드라마가 재미있잖아요.', bn: 'কোরিয়ান নাটক তো মজার!', en: 'Korean dramas are fun, you know.', kind: 'positive' },
        { ko: '오늘 비가 오잖아요.', bn: 'আজ তো বৃষ্টি হচ্ছে!', en: 'It is raining today, you know.', kind: 'positive' },
        { ko: '날씨가 맑잖아요.', bn: 'আবহাওয়া তো পরিষ্কার!', en: 'The weather is clear, you know.', kind: 'positive' },
      ],
      commonMistakes: ['Using it to tell something new: it is for what the listener already knows.', 'Using it with a boss or elder: it can sound too casual.'],
    }),
    grammar(U, 2, {
      name: 'It seems: -는/(으)ㄴ 것 같다', form: 'Verb stem + 는 것 같아요; adjective stem + ㄴ/은 것 같아요',
      bn: 'অনুমান বা মত: "...মনে হয়"। ক্রিয়ার মূলে 는 것 같아요 (오다 → 오는 것 같아요), বিশেষণের মূলে ㄴ 것 같아요 (바쁘다 → 바쁜 것) বা 은 것 같아요 (좋다 → 좋은 것)। 있다/없다 → 있는/없는 것 같아요।',
      en: 'Gives a guess or an opinion: "it seems". After a verb stem add 는 것 같아요 (오다 → 오는 것 같아요). After a vowel adjective stem add ㄴ 것 같아요 (바쁘다 → 바쁜 것 같아요); after a consonant adjective stem add 은 것 같아요 (좋다 → 좋은 것 같아요). 있다 and 없다 take 는.',
      whenToUse: 'Softly giving an opinion or guess.',
      examples: [
        { ko: '비가 오는 것 같아요.', bn: 'বৃষ্টি হচ্ছে মনে হয়।', en: 'It seems to be raining.', kind: 'positive' },
        { ko: '이 드라마가 재미있는 것 같아요.', bn: 'এই নাটক মজার মনে হয়।', en: 'This drama seems fun.', kind: 'positive' },
        { ko: '오늘은 바쁜 것 같아요.', bn: 'আজ ব্যস্ত মনে হয়।', en: 'You seem busy today.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 좋ㄴ 것 같아요: 좋 ends in a consonant, so 좋은 것.', 'Using ㄴ with 재미있다: it takes 는 (재미있는).'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Dramas', lines: [
      { speaker: 'A', ko: '한국 드라마를 자주 봐요?', bn: 'কোরিয়ান নাটক প্রায়ই দেখেন?', en: 'Do you often watch Korean dramas?' },
      { speaker: 'B', ko: '네, 재미있잖아요.', bn: 'হ্যাঁ, মজার তো!', en: 'Yes, they are fun, you know.' },
      { speaker: 'A', ko: '자막이 있어요?', bn: 'সাবটাইটেল আছে?', en: 'Are there subtitles?' },
      { speaker: 'B', ko: '네, 한국어 공부에 좋은 것 같아요.', bn: 'হ্যাঁ, কোরিয়ান শেখার জন্য ভালো মনে হয়।', en: 'Yes, it seems good for studying Korean.' },
    ] },
    { id: 'd2', title: 'Music and rain', lines: [
      { speaker: 'A', ko: '이 가수는 인기가 많아요.', bn: 'এই গায়কের জনপ্রিয়তা বেশি।', en: 'This singer is very popular.' },
      { speaker: 'B', ko: '한국 노래가 유행하는 것 같아요.', bn: 'কোরিয়ান গান জনপ্রিয় মনে হয়।', en: 'Korean songs seem to be in fashion.' },
      { speaker: 'A', ko: '비가 오는 것 같아요.', bn: 'বৃষ্টি হচ্ছে মনে হয়।', en: 'It seems to be raining.' },
      { speaker: 'B', ko: '오늘 흐리잖아요.', bn: 'আজ তো মেঘলা!', en: 'It is cloudy today, you know.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '자막 = ?', ['সাবটাইটেল', 'সংলাপ', 'গল্প', 'গায়ক'], 0, '자막 মানে "সাবটাইটেল"; 대사 মানে "সংলাপ"।', '자막 is "subtitles"; 대사 is "lines".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "singer".', ['배우', '가수', '주인공', '드라마'], 1, '가수 মানে "গায়ক"; 배우 অভিনেতা।', '가수 is "singer"; 배우 is "actor".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to cry".', ['웃다', '울다', '유행하다', '이야기'], 1, '울다 মানে "কাঁদা"; 웃다 হাসা।', '울다 is "cry"; 웃다 is "laugh".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '재미있다 → "..., you know."', ['재미있잖아요', '재미있는잖아요', '재미있어잖아요', '재미있을잖아요'], 0, '잖아요 সরাসরি মূলের পরে।', '잖아요 attaches straight to the stem.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '오다 → "It seems to be coming."', ['오는 것 같아요', '온는 것 같아요', '올는 것 같아요', '오은 것 같아요'], 0, 'ক্রিয়া: মূল + 는 것 같아요।', 'Verb: stem + 는 것 같아요.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '좋다 → "It seems good."', ['좋은 것 같아요', '좋ㄴ 것 같아요', '좋는 것 같아요', '좋 것 같아요'], 0, '좋 ব্যঞ্জনে শেষ বিশেষণ, তাই 은।', '좋 is a consonant-final adjective, so 은.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '바쁘다 → "You seem busy."', ['바쁜 것 같아요', '바쁘은 것 같아요', '바쁘는 것 같아요', '바빠 것 같아요'], 0, '바쁘 স্বরে শেষ বিশেষণ, তাই ㄴ: 바쁜।', '바쁘 is a vowel-final adjective, so ㄴ: 바쁜.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 한국 드라마를 자주 봐요?\nB: 네, 재미있잖아요.\nWhy does B watch them?', ['they are fun', 'they are short', 'they are free', 'they are old'], 0, '재미있잖아요 = মজার তো!', '재미있잖아요 means "they are fun, you know".'),
  ],
};
