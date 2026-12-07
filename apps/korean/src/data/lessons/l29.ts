import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l29';
// Lesson 29: 필리핀으로 엽서를 보내고 싶은데요 (post office; grammar: (으)로, -(으)십시오).
export const l29: Lesson = {
  id: U, unit: 29,
  objectives: ['Send a letter or parcel at the post office', 'Say where to or how with (으)로', 'Give a formal polite instruction with -(으)십시오'],
  vocabulary: [
    vocab(U, 1, '우체국', 'ucheguk', 'ডাকঘর', 'post office', 'Post', ['우체국에 가요.', 'ডাকঘরে যাই।', 'I go to the post office.']),
    vocab(U, 2, '엽서', 'yeopseo', 'পোস্টকার্ড', 'postcard', 'Post', ['엽서를 보내요.', 'পোস্টকার্ড পাঠাই।', 'I send a postcard.']),
    vocab(U, 3, '편지', 'pyeonji', 'চিঠি', 'letter', 'Post', ['편지를 보내요.', 'চিঠি পাঠাই।', 'I send a letter.']),
    vocab(U, 4, '소포', 'sopo', 'পার্সেল', 'parcel', 'Post', ['소포를 부쳐요.', 'পার্সেল পাঠাই।', 'I send a parcel.']),
    vocab(U, 5, '우표', 'upyo', 'ডাকটিকিট', 'stamp', 'Post', ['우표를 붙여요.', 'ডাকটিকিট লাগাই।', 'I put on a stamp.']),
    vocab(U, 6, '주소', 'juso', 'ঠিকানা', 'address', 'Post', ['주소를 말해요.', 'ঠিকানা বলি।', 'I say the address.']),
    vocab(U, 7, '나라', 'nara', 'দেশ', 'country', 'Places', ['어느 나라에 보내요?', 'কোন দেশে পাঠাবেন?', 'Which country will you send to?']),
    vocab(U, 8, '방글라데시', 'banggeulladesi', 'বাংলাদেশ', 'Bangladesh', 'Places', ['방글라데시로 소포를 보내요.', 'বাংলাদেশে পার্সেল পাঠাই।', 'I send a parcel to Bangladesh.']),
    vocab(U, 9, '부치다', 'buchida', 'ডাকে পাঠানো', 'to mail', 'Verbs', ['소포를 부치고 싶어요.', 'পার্সেল পাঠাতে চাই।', 'I want to mail a parcel.']),
    vocab(U, 10, '무게', 'muge', 'ওজন', 'weight', 'Post', ['무게가 얼마예요?', 'ওজন কত?', 'How much does it weigh?']),
    vocab(U, 11, '항공', 'hanggong', 'এয়ার মেইল', 'air mail', 'Post', ['항공으로 보내요.', 'এয়ার মেইলে পাঠাই।', 'I send it by air mail.']),
    vocab(U, 12, '배편', 'baepyeon', 'জাহাজে (সি মেইল)', 'sea mail', 'Post', ['배편으로 보내요.', 'জাহাজে পাঠাই।', 'I send it by sea mail.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'To, by, with: (으)로', form: 'Vowel (or ㄹ) noun + 로 / consonant noun + 으로',
      bn: 'দিক বা মাধ্যম: "...র দিকে / ...দিয়ে"। স্বর বা ㄹ-তে শেষ বিশেষ্যের পরে 로 (방글라데시로, 버스로), ব্যঞ্জনে শেষ হলে 으로 (항공으로)।',
      en: 'Marks direction ("to") or means ("by"). After a vowel or ㄹ add 로 (방글라데시로, 버스로); after another consonant add 으로 (항공으로).',
      whenToUse: 'Saying where something is sent and how.',
      examples: [
        { ko: '필리핀으로 엽서를 보내고 싶어요.', bn: 'ফিলিপাইনে পোস্টকার্ড পাঠাতে চাই।', en: 'I want to send a postcard to the Philippines.', kind: 'positive' },
        { ko: '방글라데시로 소포를 보내요.', bn: 'বাংলাদেশে পার্সেল পাঠাই।', en: 'I send a parcel to Bangladesh.', kind: 'positive' },
        { ko: '항공으로 보내요.', bn: 'এয়ার মেইলে পাঠাই।', en: 'I send it by air mail.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 항공로: 항공 ends in a consonant, so 항공으로.', 'Confusing 에 and (으)로: 에 is the destination point, (으)로 stresses direction or means.'],
    }),
    grammar(U, 2, {
      name: 'Formal instruction: -(으)십시오', form: 'Vowel stem + 십시오 / consonant stem + 으십시오',
      bn: 'সম্মানের সাথে আনুষ্ঠানিক নির্দেশ: "...করুন"। স্বরে শেষ মূলের পরে 십시오 (기다리다 → 기다리십시오), ব্যঞ্জনে 으십시오 (앉다 → 앉으십시오)।',
      en: 'A formal and polite instruction: "please ...". After a vowel stem add 십시오 (기다리다 → 기다리십시오); after a consonant stem add 으십시오 (앉다 → 앉으십시오).',
      whenToUse: 'Notices, announcements and formal service.',
      examples: [
        { ko: '여기에서 기다리십시오.', bn: 'এখানে অপেক্ষা করুন।', en: 'Please wait here.', kind: 'positive' },
        { ko: '주소를 쓰십시오.', bn: 'ঠিকানা লিখুন।', en: 'Please write the address.', kind: 'positive' },
        { ko: '여기에 앉으십시오.', bn: 'এখানে বসুন।', en: 'Please sit here.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 앉십시오: 앉 ends in a consonant, so 앉으십시오.', 'Using it with friends: it is formal.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Sending a postcard', lines: [
      { speaker: 'A', ko: '방글라데시로 엽서를 보내고 싶은데요.', bn: 'বাংলাদেশে পোস্টকার্ড পাঠাতে চাই।', en: 'I would like to send a postcard to Bangladesh.' },
      { speaker: 'B', ko: '우표를 붙이십시오.', bn: 'ডাকটিকিট লাগান।', en: 'Please put on a stamp.' },
      { speaker: 'A', ko: '항공으로 보낼까요?', bn: 'এয়ার মেইলে পাঠাব?', en: 'Shall I send it by air mail?' },
      { speaker: 'B', ko: '네, 빨라요.', bn: 'হ্যাঁ, দ্রুত যায়।', en: 'Yes, it is fast.' },
    ] },
    { id: 'd2', title: 'A parcel', lines: [
      { speaker: 'A', ko: '소포를 부치고 싶어요.', bn: 'পার্সেল পাঠাতে চাই।', en: 'I want to mail a parcel.' },
      { speaker: 'B', ko: '주소를 쓰십시오.', bn: 'ঠিকানা লিখুন।', en: 'Please write the address.' },
      { speaker: 'A', ko: '무게가 얼마예요?', bn: 'ওজন কত?', en: 'How much does it weigh?' },
      { speaker: 'B', ko: '삼 킬로예요.', bn: 'তিন কেজি।', en: 'Three kilograms.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '우체국 = ?', ['ডাকঘর', 'ব্যাংক', 'হাসপাতাল', 'ফার্মেসি'], 0, '우체국 মানে "ডাকঘর"।', '우체국 means "post office".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "parcel".', ['편지', '엽서', '소포', '우표'], 2, '소포 মানে "পার্সেল"।', '소포 means "parcel".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "address".', ['주소', '무게', '나라', '항공'], 0, '주소 মানে "ঠিকানা"।', '주소 means "address".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '방글라데시 ( ) 소포를 보내요. (to Bangladesh)', ['로', '으로', '에서', '까지'], 0, '시 স্বরে শেষ, তাই 로।', 'The word ends in a vowel, so 로.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '항공 ( ) 보내요. (by air mail)', ['으로', '로', '이나', '마다'], 0, '공 ব্যঞ্জনে শেষ, তাই 으로।', 'The word ends in a consonant, so 으로.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '기다리다 → "Please wait." (formal)', ['기다리십시오', '기다리으십시오', '기다립시오', '기다려십시오'], 0, '리 স্বরে শেষ, তাই 십시오।', '리 ends in a vowel, so 십시오.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '앉다 → "Please sit." (formal)', ['앉으십시오', '앉십시오', '앉시오', '앉아십시오'], 0, '앉 ব্যঞ্জনে শেষ, তাই 으십시오।', '앉 ends in a consonant, so 으십시오.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 소포를 부치고 싶어요.\nB: 주소를 쓰십시오.\nWhat must A write?', ['the address', 'the weight', 'the price', 'a letter'], 0, '주소 = ঠিকানা।', '주소 means "address".'),
  ],
};
