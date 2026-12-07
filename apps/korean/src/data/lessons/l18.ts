import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l18';
// Lesson 18: 버스나 지하철을 타고 가요 (transport; grammar: (이)나, 에서 까지).
export const l18: Lesson = {
  id: U, unit: 18,
  objectives: ['Name the means of transport and say how long a trip takes', 'Offer a choice with (이)나', 'Say "from ... to ..." with 에서 and 까지'],
  vocabulary: [
    vocab(U, 1, '버스', 'beoseu', 'বাস', 'bus', 'Transport', ['버스를 타요.', 'বাসে চড়ি।', 'I take the bus.']),
    vocab(U, 2, '지하철', 'jihacheol', 'মেট্রো', 'subway', 'Transport', ['지하철을 타고 가요.', 'মেট্রোতে চড়ে যাই।', 'I go by subway.']),
    vocab(U, 3, '택시', 'taeksi', 'ট্যাক্সি', 'taxi', 'Transport', ['택시를 타요.', 'ট্যাক্সিতে চড়ি।', 'I take a taxi.']),
    vocab(U, 4, '기차', 'gicha', 'ট্রেন', 'train', 'Transport', ['기차를 타고 가요.', 'ট্রেনে চড়ে যাই।', 'I go by train.']),
    vocab(U, 5, '역', 'yeok', 'স্টেশন', 'station', 'Places', ['역에서 내려요.', 'স্টেশনে নামি।', 'I get off at the station.']),
    vocab(U, 6, '정류장', 'jeongnyujang', 'বাস স্টপ', 'bus stop', 'Places', ['정류장에서 기다려요.', 'বাস স্টপে অপেক্ষা করি।', 'I wait at the bus stop.']),
    vocab(U, 7, '회사', 'hoesa', 'কোম্পানি / অফিস', 'company, workplace', 'Places', ['집에서 회사까지 멀어요.', 'বাসা থেকে অফিস পর্যন্ত দূরে।', 'It is far from home to work.']),
    vocab(U, 8, '분', 'bun', 'মিনিট', 'minute', 'Time', ['삼십 분이에요.', 'ত্রিশ মিনিট।', 'It is thirty minutes.']),
    vocab(U, 9, '걸리다', 'geollida', 'সময় লাগা', 'to take (time)', 'Verbs', ['시간이 많이 걸리고 멀어요.', 'অনেক সময় লাগে আর দূরে।', 'It takes a lot of time and is far.']),
    vocab(U, 10, '내리다', 'naerida', 'নামা', 'to get off', 'Verbs', ['정류장에서 내리세요.', 'বাস স্টপে নামুন।', 'Please get off at the bus stop.']),
    vocab(U, 11, '멀다', 'meolda', 'দূরে হওয়া', 'to be far', 'States', ['회사가 멀어요.', 'অফিস দূরে।', 'The workplace is far.']),
    vocab(U, 12, '타다', 'tada', 'চড়া', 'to ride, to take (transport)', 'Verbs', ['버스를 타고 가요.', 'বাসে চড়ে যাই।', 'I go by bus.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Or: (이)나', form: 'Noun ending in a vowel + 나 / noun ending in a consonant + 이나',
      bn: 'দুইটির মধ্যে পছন্দ: "...বা ..."। স্বরে শেষ বিশেষ্যের পরে 나 (버스나), ব্যঞ্জনে শেষ বিশেষ্যের পরে 이나 (밥이나)।',
      en: 'Offers a choice: "or". After a noun ending in a vowel use 나 (버스나); after a consonant use 이나 (밥이나).',
      whenToUse: 'Listing two options, such as two ways to travel.',
      examples: [
        { ko: '버스나 지하철을 타요.', bn: 'বাস বা মেট্রোতে চড়ি।', en: 'I take the bus or the subway.', kind: 'positive' },
        { ko: '커피나 물을 마셔요.', bn: 'কফি বা পানি খাই।', en: 'I drink coffee or water.', kind: 'positive' },
        { ko: '밥이나 빵을 먹어요.', bn: 'ভাত বা রুটি খাই।', en: 'I eat rice or bread.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 밥나: 밥 ends in a consonant, so 밥이나.', 'Writing 버스이나: 버스 ends in a vowel, so 버스나.'],
    }),
    grammar(U, 2, {
      name: 'From ... to ...: 에서 까지', form: 'Place + 에서 + place + 까지',
      bn: '"...থেকে ...পর্যন্ত": শুরুর স্থানের পরে 에서, শেষ স্থানের পরে 까지। দূরত্ব বা সময় বলতে এটি ব্যবহার হয়।',
      en: 'Means "from ... to ...": 에서 after the starting place, 까지 after the end place. Used for distance and travel time.',
      whenToUse: 'Saying how far or how long it is between two places.',
      examples: [
        { ko: '집에서 회사까지 삼십 분 걸려요.', bn: 'বাসা থেকে অফিস পর্যন্ত ত্রিশ মিনিট লাগে।', en: 'It takes thirty minutes from home to work.', kind: 'positive' },
        { ko: '역에서 병원까지 멀어요.', bn: 'স্টেশন থেকে হাসপাতাল পর্যন্ত দূরে।', en: 'It is far from the station to the hospital.', kind: 'positive' },
        { ko: '정류장에서 집까지 걸어요.', bn: 'বাস স্টপ থেকে বাসা পর্যন্ত হাঁটি।', en: 'I walk from the bus stop to home.', kind: 'positive' },
      ],
      commonMistakes: ['Swapping them: 에서 marks the start, 까지 the end.', 'Using 에서 for a time of day: here it is for places.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Going to work', lines: [
      { speaker: 'A', ko: '회사에 어떻게 가요?', bn: 'অফিসে কীভাবে যান?', en: 'How do you get to work?' },
      { speaker: 'B', ko: '버스나 지하철을 타고 가요.', bn: 'বাস বা মেট্রোতে চড়ে যাই।', en: 'I go by bus or subway.' },
      { speaker: 'A', ko: '집에서 회사까지 얼마나 걸려요?', bn: 'বাসা থেকে অফিস পর্যন্ত কতক্ষণ লাগে?', en: 'How long does it take from home to work?' },
      { speaker: 'B', ko: '삼십 분 걸려요.', bn: 'ত্রিশ মিনিট লাগে।', en: 'It takes thirty minutes.' },
    ] },
    { id: 'd2', title: 'Getting off', lines: [
      { speaker: 'A', ko: '병원이 멀어요?', bn: 'হাসপাতাল কি দূরে?', en: 'Is the hospital far?' },
      { speaker: 'B', ko: '아니요, 정류장에서 내리세요.', bn: 'না, বাস স্টপে নামুন।', en: 'No, get off at the bus stop.' },
      { speaker: 'A', ko: '택시를 탈까요?', bn: 'ট্যাক্সিতে চড়ব?', en: 'Shall I take a taxi?' },
      { speaker: 'B', ko: '네, 좋아요.', bn: 'হ্যাঁ, ভালো।', en: 'Yes, good.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '지하철 = ?', ['মেট্রো', 'বাস', 'ট্যাক্সি', 'ট্রেন'], 0, '지하철 মানে "মেট্রো"; 기차 মানে "ট্রেন"।', '지하철 is "subway"; 기차 is "train".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "bus stop".', ['역', '정류장', '회사', '택시'], 1, '정류장 মানে "বাস স্টপ"।', '정류장 means "bus stop".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to get off".', ['타다', '걸리다', '내리다', '멀다'], 2, '내리다 মানে "নামা"; 타다 মানে "চড়া"।', '내리다 is "get off"; 타다 is "ride".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '버스 ( ) 지하철 (bus or subway)', ['나', '이나', '은', '를'], 0, '버스 স্বরে শেষ, তাই 나।', '버스 ends in a vowel, so 나.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '밥 ( ) 빵 (rice or bread)', ['이나', '나', '에서', '까지'], 0, '밥 ব্যঞ্জনে শেষ, তাই 이나।', '밥 ends in a consonant, so 이나.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '집( ) 회사( ) 삼십 분 걸려요.', ['에서, 까지', '까지, 에서', '이나, 나', '를, 은'], 0, 'শুরু = 에서, শেষ = 까지।', 'Start = 에서, end = 까지.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which means "from the station to the hospital"?', ['역에서 병원까지', '역까지 병원에서', '역이나 병원까지', '역에서 병원이나'], 0, 'শুরুর স্থান + 에서, শেষ স্থান + 까지।', 'Start place + 에서, end place + 까지.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 집에서 회사까지 얼마나 걸려요?\nB: 삼십 분 걸려요.\nHow long does it take?', ['30 minutes', '3 hours', '13 minutes', '1 hour'], 0, '삼십 분 = ত্রিশ মিনিট।', '삼십 분 is thirty minutes.'),
  ],
};
