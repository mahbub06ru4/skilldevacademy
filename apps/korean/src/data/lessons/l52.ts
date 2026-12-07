import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l52';
// Lesson 52: 근로 조건이 좋은 편이에요 (working conditions).
// No grammar column in the Bangla books for 51 to 60: our own teaching focus (에 비해서, -는 대신에).
// No pay, hours or legal figures are stated; every example is a made-up illustration.
export const l52: Lesson = {
  id: U, unit: 52,
  objectives: ['Describe and compare working conditions', 'Compare with 에 비해서', 'Say "in return" or "instead" with -는 대신에'],
  vocabulary: [
    vocab(U, 1, '근로', 'geunro', 'শ্রম / কাজ', 'labour, work', 'Conditions', ['근로 계약서를 읽어요.', 'কাজের চুক্তিপত্র পড়ি।', 'I read the work contract.']),
    vocab(U, 2, '조건', 'jogeon', 'শর্ত', 'condition', 'Conditions', ['조건이 좋아요.', 'শর্ত ভালো।', 'The conditions are good.']),
    vocab(U, 3, '휴식', 'hyusik', 'বিশ্রাম', 'rest, break', 'Conditions', ['휴식 시간이 있어요.', 'বিশ্রামের সময় আছে।', 'There is a rest period.']),
    vocab(U, 4, '휴게실', 'hyugesil', 'বিশ্রামকক্ষ', 'rest room, break room', 'Places', ['휴게실에서 쉬어요.', 'বিশ্রামকক্ষে বিশ্রাম নিই।', 'I rest in the break room.']),
    vocab(U, 5, '기숙사', 'gisuksa', 'ডরমিটরি', 'dormitory', 'Places', ['기숙사에서 살아요.', 'ডরমিটরিতে থাকি।', 'I live in a dormitory.']),
    vocab(U, 6, '임금', 'imgeum', 'মজুরি', 'wages', 'Conditions', ['임금을 받아요.', 'মজুরি পাই।', 'I receive wages.']),
    vocab(U, 7, '수당', 'sudang', 'ভাতা', 'allowance', 'Conditions', ['수당이 있어요.', 'ভাতা আছে।', 'There is an allowance.']),
    vocab(U, 8, '계약서', 'gyeyakseo', 'চুক্তিপত্র', 'contract (document)', 'Conditions', ['계약서를 읽어요.', 'চুক্তিপত্র পড়ি।', 'I read the contract.']),
    vocab(U, 9, '숙소', 'sukso', 'থাকার জায়গা', 'lodging', 'Places', ['숙소가 회사 옆에 있어요.', 'থাকার জায়গা অফিসের পাশে।', 'The lodging is next to the company.']),
    vocab(U, 10, '교통', 'gyotong', 'যাতায়াত', 'transport, traffic', 'Conditions', ['교통이 편해요.', 'যাতায়াত সুবিধাজনক।', 'Transport is convenient.']),
    vocab(U, 11, '비교하다', 'bigyohada', 'তুলনা করা', 'to compare', 'Verbs', ['조건을 비교해요.', 'শর্ত তুলনা করি।', 'I compare conditions.']),
    vocab(U, 12, '비슷하다', 'biseuthada', 'প্রায় একই হওয়া', 'to be similar', 'States', ['두 회사가 비슷해요.', 'দুটি কোম্পানি প্রায় একই।', 'The two companies are similar.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Compared with: 에 비해서', form: 'Noun + 에 비해서',
      bn: 'তুলনা: "...র তুলনায়"। বিশেষ্যের পরে 에 비해서, তারপর তুলনার কথা। Lesson 31-এর 보다-র মতো, কিন্তু আরও আনুষ্ঠানিক।',
      en: 'Compares with a standard: "compared with ...". Put 에 비해서 after the noun, then the comparison. It is like 보다 (Lesson 31) but more formal.',
      whenToUse: 'Comparing companies, dormitories and conditions.',
      examples: [
        { ko: '다른 회사에 비해서 휴식 시간이 많아요.', bn: 'অন্য কোম্পানির তুলনায় বিশ্রামের সময় বেশি।', en: 'Compared with other companies there is more rest time.', kind: 'positive' },
        { ko: '서울에 비해서 교통이 불편해요.', bn: 'সিউলের তুলনায় যাতায়াত অসুবিধাজনক।', en: 'Compared with Seoul the transport is inconvenient.', kind: 'positive' },
        { ko: '작년에 비해서 일이 많아요.', bn: 'গত বছরের তুলনায় কাজ বেশি।', en: 'Compared with last year there is more work.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 서울를 비해서: it is 서울에 비해서.', 'Using it with a verb stem: it follows a noun.'],
    }),
    grammar(U, 2, {
      name: 'In return / instead: -는 대신에', form: 'Verb stem + 는 대신에; adjective stem + ㄴ/은 대신에; noun + 대신에',
      bn: '"...এর বদলে / ...এর বিনিময়ে": এক দিকে ভালো, অন্য দিকে কম। ক্রিয়ায় 는 대신에, বিশেষণে ㄴ 대신에 (힘든 대신에) বা 은 대신에 (적은 대신에)। বিশেষ্যে শুধু 대신에।',
      en: 'Means "instead of" or "in return for": one side is good, the other less so. Verbs take 는 대신에; vowel adjectives take ㄴ 대신에 (힘든 대신에); consonant adjectives take 은 대신에 (적은 대신에); nouns take 대신에.',
      whenToUse: 'Weighing the good and bad points of a job.',
      examples: [
        { ko: '일이 힘든 대신에 임금이 많아요.', bn: 'কাজ কঠিন হলেও বিনিময়ে মজুরি বেশি।', en: 'The work is hard, but in return the wages are high.', kind: 'positive' },
        { ko: '야근하는 대신에 휴일에 쉬어요.', bn: 'ওভারটাইমের বদলে ছুটির দিনে বিশ্রাম নিই।', en: 'In return for working overtime I rest on days off.', kind: 'positive' },
        { ko: '기숙사 대신에 숙소를 구해요.', bn: 'ডরমিটরির বদলে অন্য থাকার জায়গা খুঁজি।', en: 'I look for lodging instead of the dormitory.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 적ㄴ 대신에: 적 ends in a consonant, so 적은 대신에.', 'Using it as plain "because": it shows a trade-off.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Comparing jobs', lines: [
      { speaker: 'A', ko: '근로 조건이 어때요?', bn: 'কাজের শর্ত কেমন?', en: 'What are the working conditions like?' },
      { speaker: 'B', ko: '좋은 편이에요.', bn: 'মোটামুটি ভালো।', en: 'They are fairly good.' },
      { speaker: 'A', ko: '다른 회사에 비해서 어때요?', bn: 'অন্য কোম্পানির তুলনায় কেমন?', en: 'How compared with other companies?' },
      { speaker: 'B', ko: '비슷해요. 숙소가 가까워요.', bn: 'প্রায় একই। থাকার জায়গা কাছে।', en: 'Similar. The lodging is close.' },
    ] },
    { id: 'd2', title: 'Good and bad', lines: [
      { speaker: 'A', ko: '일이 힘든 대신에 임금이 많아요.', bn: 'কাজ কঠিন হলেও বিনিময়ে মজুরি বেশি।', en: 'The work is hard, but in return the wages are high.' },
      { speaker: 'B', ko: '휴식 시간은요?', bn: 'বিশ্রামের সময়?', en: 'And rest time?' },
      { speaker: 'A', ko: '휴게실에서 쉬어요.', bn: 'বিশ্রামকক্ষে বিশ্রাম নিই।', en: 'I rest in the break room.' },
      { speaker: 'B', ko: '계약서를 꼭 읽어 보세요.', bn: 'চুক্তিপত্র অবশ্যই পড়ে দেখুন।', en: 'Be sure to read the contract.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '임금 = ?', ['মজুরি', 'শর্ত', 'ভাতা', 'চুক্তিপত্র'], 0, '임금 মানে "মজুরি"; 수당 মানে "ভাতা"।', '임금 is "wages"; 수당 is "allowance".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "dormitory".', ['기숙사', '휴게실', '숙소', '교통'], 0, '기숙사 মানে "ডরমিটরি"।', '기숙사 means "dormitory".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to compare".', ['비교하다', '비슷하다', '휴식', '근로'], 0, '비교하다 মানে "তুলনা করা"।', '비교하다 means "to compare".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '작년 → "compared with last year"', ['작년에 비해서', '작년를 비해서', '작년보다 비해서', '작년은 비해서'], 0, 'বিশেষ্য + 에 비해서।', 'Noun + 에 비해서.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '힘들다 → "hard, but in return"', ['힘든 대신에', '힘들은 대신에', '힘드는 대신에', '힘들 대신에'], 0, 'ㄹ-বিশেষণে ㄹ বাদ: 힘든।', 'ㄹ-adjectives drop ㄹ: 힘든.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '적다 → "few, but in return"', ['적은 대신에', '적ㄴ 대신에', '적는 대신에', '적 대신에'], 0, '적 ব্যঞ্জনে শেষ, তাই 은।', '적 ends in a consonant, so 은.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '야근하다 → "in return for working overtime"', ['야근하는 대신에', '야근한 대신에', '야근하은 대신에', '야근할 대신에'], 0, 'ক্রিয়া: মূল + 는 대신에।', 'Verb: stem + 는 대신에.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 근로 조건이 어때요?\nB: 좋은 편이에요.\nHow are the conditions?', ['fairly good', 'very bad', 'unknown', 'changing'], 0, '좋은 편이에요 = মোটামুটি ভালো।', '좋은 편이에요 means "fairly good".'),
  ],
};
