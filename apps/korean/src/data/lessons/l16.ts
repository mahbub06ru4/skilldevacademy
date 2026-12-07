import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l16';
// Lesson 16: 시간이 있을 때 주로 테니스를 치러 가요 (free time and sport; grammar: -(으)ㄹ 때, -(으)러 가다).
export const l16: Lesson = {
  id: U, unit: 16,
  objectives: ['Say what you do in your free time', 'Say "when ..." with -(으)ㄹ 때', 'Say you go somewhere to do something with -(으)러 가다'],
  vocabulary: [
    vocab(U, 1, '테니스', 'teniseu', 'টেনিস', 'tennis', 'Sport', ['시간이 있을 때 테니스를 해요.', 'সময় থাকলে আমি টেনিস খেলি।', 'When I have time I play tennis.']),
    vocab(U, 2, '운동하다', 'undonghada', 'ব্যায়াম করা', 'to exercise', 'Sport', ['매일 운동해요.', 'প্রতিদিন ব্যায়াম করি।', 'I exercise every day.']),
    vocab(U, 3, '공원', 'gongwon', 'পার্ক', 'park', 'Places', ['공원에서 산책해요.', 'পার্কে হাঁটি।', 'I walk in the park.']),
    vocab(U, 4, '산', 'san', 'পাহাড়', 'mountain', 'Places', ['주말에 산에 가요.', 'সপ্তাহান্তে পাহাড়ে যাই।', 'I go to the mountain at the weekend.']),
    vocab(U, 5, '주로', 'juro', 'প্রধানত', 'mostly', 'Frequency', ['주로 공원에 가요.', 'প্রধানত পার্কে যাই।', 'I mostly go to the park.']),
    vocab(U, 6, '자주', 'jaju', 'প্রায়ই', 'often', 'Frequency', ['자주 운동해요.', 'প্রায়ই ব্যায়াম করি।', 'I often exercise.']),
    vocab(U, 7, '치다', 'chida', 'খেলা (টেনিস ইত্যাদি)', 'to play (tennis etc.)', 'Sport', ['테니스를 치러 가요.', 'টেনিস খেলতে যাই।', 'I go to play tennis.']),
    vocab(U, 8, '산책하다', 'sanchaekhada', 'হাঁটতে যাওয়া', 'to take a walk', 'Leisure', ['공원에서 산책해요.', 'পার্কে হাঁটতে যাই।', 'I take a walk in the park.']),
    vocab(U, 9, '수영하다', 'suyeonghada', 'সাঁতার কাটা', 'to swim', 'Sport', ['주말에 수영해요.', 'সপ্তাহান্তে সাঁতার কাটি।', 'I swim at the weekend.']),
    vocab(U, 10, '축구', 'chukgu', 'ফুটবল', 'football', 'Sport', ['친구하고 축구를 해요.', 'বন্ধুর সাথে ফুটবল খেলি।', 'I play football with friends.']),
    vocab(U, 11, '한가하다', 'hangahada', 'অবসর থাকা', 'to be free (not busy)', 'States', ['오늘은 한가해요.', 'আজ আমার অবসর আছে।', 'I am free today.']),
    vocab(U, 12, '등산하다', 'deungsanhada', 'পাহাড়ে চড়া', 'to hike', 'Leisure', ['일요일에 등산해요.', 'রবিবার পাহাড়ে চড়ি।', 'I hike on Sunday.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'When: -(으)ㄹ 때', form: 'Vowel stem + ㄹ 때 / consonant stem + 을 때',
      bn: '"...র সময়ে / ...লে": স্বরে শেষ মূলের পরে ㄹ 때 (오다 → 올 때), ব্যঞ্জনে শেষ মূলের পরে 을 때 (있다 → 있을 때)। 하다 → 할 때।',
      en: 'Means "when ...". After a vowel stem add ㄹ 때 (오다 → 올 때); after a consonant stem add 을 때 (있다 → 있을 때); 하다 becomes 할 때.',
      whenToUse: 'To say what you usually do at a certain time or in a certain state.',
      examples: [
        { ko: '시간이 있을 때 테니스를 해요.', bn: 'সময় থাকলে টেনিস খেলি।', en: 'When I have time I play tennis.', kind: 'positive' },
        { ko: '한가할 때 공원에 가요.', bn: 'অবসর থাকলে পার্কে যাই।', en: 'When I am free I go to the park.', kind: 'positive' },
        { ko: '비가 올 때 집에서 쉬어요.', bn: 'বৃষ্টি হলে বাসায় বিশ্রাম নিই।', en: 'When it rains I rest at home.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 있ㄹ 때: 있다 ends in a consonant, so 있을 때.', 'Writing 하을 때: 하다 gives 할 때.'],
    }),
    grammar(U, 2, {
      name: 'Going in order to: -(으)러 가다', form: 'Vowel stem + 러 가요 / consonant stem + 으러 가요',
      bn: '"...তে যাই": উদ্দেশ্য বোঝায়। স্বরে শেষ মূলের পরে 러 (치다 → 치러), ব্যঞ্জনে 으러 (먹다 → 먹으러)। শেষে 가다 বা 오다 থাকে।',
      en: 'Means "go in order to ...". After a vowel stem add 러 (치다 → 치러); after a consonant stem add 으러 (먹다 → 먹으러). It is followed by 가다 or 오다.',
      whenToUse: 'Saying why you are going somewhere.',
      examples: [
        { ko: '테니스를 치러 가요.', bn: 'টেনিস খেলতে যাই।', en: 'I go to play tennis.', kind: 'positive' },
        { ko: '수영하러 가요.', bn: 'সাঁতার কাটতে যাই।', en: 'I go to swim.', kind: 'positive' },
        { ko: '밥을 먹으러 식당에 가요.', bn: 'ভাত খেতে রেস্তোরাঁয় যাই।', en: 'I go to the restaurant to eat.', kind: 'positive' },
      ],
      commonMistakes: ['Following it with a verb other than 가다 or 오다.', 'Writing 먹러 가요: a consonant stem needs 으러.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Free time', lines: [
      { speaker: 'A', ko: '시간이 있을 때 뭐 해요?', bn: 'সময় থাকলে কী করেন?', en: 'What do you do when you have time?' },
      { speaker: 'B', ko: '주로 테니스를 치러 가요.', bn: 'প্রধানত টেনিস খেলতে যাই।', en: 'I mostly go to play tennis.' },
      { speaker: 'A', ko: '자주 가요?', bn: 'প্রায়ই যান?', en: 'Do you go often?' },
      { speaker: 'B', ko: '네, 주말마다 공원에 가요.', bn: 'হ্যাঁ, প্রতি সপ্তাহান্তে পার্কে যাই।', en: 'Yes, I go to the park every weekend.' },
    ] },
    { id: 'd2', title: 'Sunday', lines: [
      { speaker: 'A', ko: '일요일에 한가해요?', bn: 'রবিবার কি অবসর আছে?', en: 'Are you free on Sunday?' },
      { speaker: 'B', ko: '네, 한가해요.', bn: 'হ্যাঁ, অবসর আছে।', en: 'Yes, I am free.' },
      { speaker: 'A', ko: '같이 등산하러 갈까요?', bn: 'একসাথে পাহাড়ে চড়তে যাবেন?', en: 'Shall we go hiking together?' },
      { speaker: 'B', ko: '좋아요.', bn: 'ভালো।', en: 'Good.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '자주 = ?', ['প্রায়ই', 'প্রধানত', 'আজ', 'একসাথে'], 0, '자주 মানে "প্রায়ই"; 주로 মানে "প্রধানত"।', '자주 is "often"; 주로 is "mostly".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "park".', ['산', '공원', '축구', '테니스'], 1, '공원 মানে "পার্ক"।', '공원 means "park".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to swim".', ['수영하다', '산책하다', '등산하다', '운동하다'], 0, '수영하다 মানে "সাঁতার কাটা"।', '수영하다 means "to swim".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '있다 → "when I have"', ['있을 때', '있ㄹ 때', '있는 때', '있 때'], 0, '있 ব্যঞ্জনে শেষ, তাই 을 때।', '있 ends in a consonant, so 을 때.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '오다 → "when it comes"', ['올 때', '오을 때', '오 때', '오는 때'], 0, '오 স্বরে শেষ, তাই ㄹ 때: 올 때।', '오 ends in a vowel, so ㄹ 때: 올 때.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '치다 → "go to play (tennis)"', ['치러 가요', '치으러 가요', '쳐러 가요', '치고 가요'], 0, '치 স্বরে শেষ, তাই 러 가요।', '치 ends in a vowel, so 러 가요.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '먹다 → "go to eat"', ['먹으러 가요', '먹러 가요', '먹어러 가요', '먹을러 가요'], 0, '먹 ব্যঞ্জনে শেষ, তাই 으러 가요।', '먹 ends in a consonant, so 으러 가요.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 시간이 있을 때 뭐 해요?\nB: 주로 테니스를 치러 가요.\nWhat does B mostly do?', ['plays tennis', 'swims', 'hikes', 'cooks'], 0, 'B 주로 테니스를 치러 যায়।', 'B mostly goes to play tennis.'),
  ],
};
