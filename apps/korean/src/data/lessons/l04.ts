import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l04';
// Preliminary item 4 of the Bangla self-study edition: 안녕하세요 (Hello).
// The books print no grammar column for the preliminary items. The two grammar points are our own teaching focus:
// choosing the right greeting, and the formal ending in thanks and apologies (the full rule is in lesson 27).
export const l04: Lesson = {
  id: U, unit: 4,
  objectives: ['Greet people and meet someone for the first time', 'Say thank you, sorry and goodbye correctly', 'Choose between 가세요 and 계세요 when parting'],
  vocabulary: [
    vocab(U, 1, '안녕하세요', 'annyeonghaseyo', 'আসসালামু আলাইকুম / নমস্কার / হ্যালো', 'hello', 'Greetings', ['안녕하세요? 저는 라힘입니다.', 'হ্যালো, আমি রহিম।', 'Hello? I am Rahim.']),
    vocab(U, 2, '만나다', 'mannada', 'দেখা হওয়া / সাক্ষাৎ করা', 'to meet', 'Actions', ['만나서 반갑습니다.', 'আপনার সাথে দেখা হয়ে ভালো লাগল।', 'Nice to meet you.']),
    vocab(U, 3, '반갑습니다', 'bangapseumnida', 'দেখা হয়ে ভালো লাগল', 'glad to meet you', 'Greetings', ['만나서 반갑습니다.', 'আপনার সাথে দেখা হয়ে ভালো লাগল।', 'Nice to meet you.']),
    vocab(U, 4, '감사합니다', 'gamsahamnida', 'ধন্যবাদ', 'thank you', 'Greetings', ['감사합니다.', 'ধন্যবাদ।', 'Thank you.']),
    vocab(U, 5, '죄송합니다', 'joesonghamnida', 'দুঃখিত / মাফ করবেন', 'I am sorry', 'Greetings', ['죄송합니다.', 'দুঃখিত।', 'I am sorry.']),
    vocab(U, 6, '괜찮다', 'gwaenchanta', 'ঠিক আছে / সমস্যা নেই', 'to be all right', 'Greetings', ['괜찮아요.', 'ঠিক আছে।', 'It is all right.']),
    vocab(U, 7, '안녕히 가세요', 'annyeonghi gaseyo', 'আসুন (যে চলে যাচ্ছে তাকে)', 'goodbye (to the one leaving)', 'Greetings', ['안녕히 가세요.', 'ভালোভাবে যান।', 'Goodbye (you are leaving).']),
    vocab(U, 8, '안녕히 계세요', 'annyeonghi gyeseyo', 'থাকুন (যে থেকে যাচ্ছে তাকে)', 'goodbye (to the one staying)', 'Greetings', ['안녕히 계세요.', 'ভালোভাবে থাকুন।', 'Goodbye (I am leaving).']),
    vocab(U, 9, '처음', 'cheoeum', 'প্রথমবার', 'first time', 'Greetings', ['처음 뵙겠습니다.', 'প্রথম পরিচয়ে আপনাকে সম্মান জানাই।', 'How do you do? (first meeting)']),
    vocab(U, 10, '내일', 'naeil', 'আগামীকাল', 'tomorrow', 'Time', ['내일 또 만나요.', 'আগামীকাল আবার দেখা হবে।', 'See you again tomorrow.']),
    vocab(U, 11, '지내다', 'jinaeda', 'দিন কাটানো / থাকা', 'to get along, to spend time', 'Greetings', ['잘 지내요?', 'ভালো আছেন?', 'Are you doing well?']),
    vocab(U, 12, '실례합니다', 'sillyehamnida', 'মাফ করবেন / এক্সকিউজ মি', 'excuse me', 'Greetings', ['실례합니다.', 'মাফ করবেন।', 'Excuse me.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Parting: 안녕히 가세요 / 안녕히 계세요', form: '안녕히 + 가세요 (to the one who leaves) / 계세요 (to the one who stays)',
      bn: 'বিদায়ের সময় দুটি আলাদা বাক্য। যে চলে যাচ্ছে তাকে বলা হয় 안녕히 가세요 (ভালোভাবে যান)। যে থেকে যাচ্ছে তাকে বলা হয় 안녕히 계세요 (ভালোভাবে থাকুন)। আপনি কোথায় আছেন সেটাই ঠিক করে কোনটি বলবেন।',
      en: 'Korean has two goodbyes. Say 안녕히 가세요 to the person who is leaving ("go well"). Say 안녕히 계세요 to the person who is staying ("stay well"). If you both leave, you can say 안녕히 가세요 to each other.',
      whenToUse: 'At the end of every meeting, class or visit.',
      examples: [
        { ko: '안녕히 가세요.', bn: 'ভালোভাবে যান (আপনি থাকছেন, অন্যজন যাচ্ছে)।', en: 'Goodbye (said to the one leaving).', kind: 'positive' },
        { ko: '안녕히 계세요.', bn: 'ভালোভাবে থাকুন (আপনি যাচ্ছেন, অন্যজন থাকছে)।', en: 'Goodbye (said to the one staying).', kind: 'positive' },
        { ko: '내일 또 만나요.', bn: 'আগামীকাল আবার দেখা হবে।', en: 'See you again tomorrow.', kind: 'positive' },
      ],
      commonMistakes: ['Saying 안녕히 가세요 to someone who stays: it means "go well" and is for the one leaving.', 'Saying 안녕하세요 as a goodbye: it is a hello.'],
    }),
    grammar(U, 2, {
      name: 'Formal ending in set phrases: -ㅂ니다/-습니다', form: 'Vowel stem + ㅂ니다 (감사하 → 감사합니다); consonant stem + 습니다 (반갑 → 반갑습니다)',
      bn: 'ধন্যবাদ, দুঃখপ্রকাশ ও পরিচয়ের কথায় আনুষ্ঠানিক শেষ 습니다 বা ㅂ니다 ব্যবহার হয়। মূল স্বরে শেষ হলে ㅂ니다 (감사하다 → 감사합니다), ব্যঞ্জনে শেষ হলে 습니다 (반갑다 → 반갑습니다)। এখন এগুলো বাক্যাংশ হিসেবে মুখস্থ করুন; পূর্ণ নিয়ম পাঠ ২৭-এ।',
      en: 'Thanks, apologies and introductions use the formal ending. Vowel stems take ㅂ니다 (감사합니다, 죄송합니다, 실례합니다); consonant stems take 습니다 (반갑습니다). Learn them as set phrases now; the rule is in lesson 27.',
      whenToUse: 'At work, with a supervisor, and with people you meet for the first time.',
      examples: [
        { ko: '감사합니다.', bn: 'ধন্যবাদ।', en: 'Thank you.', kind: 'positive' },
        { ko: '죄송합니다.', bn: 'দুঃখিত।', en: 'I am sorry.', kind: 'positive' },
        { ko: '만나서 반갑습니다.', bn: 'আপনার সাথে দেখা হয়ে ভালো লাগল।', en: 'Nice to meet you.', kind: 'positive' },
      ],
      commonMistakes: ['Writing 반갑니다: 반갑 ends in a consonant, so it needs 습니다.', 'Writing 감사하습니다: 하 ends in a vowel, so it takes ㅂ니다 and becomes 합니다.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'Meeting for the first time', lines: [
      { speaker: 'A', ko: '안녕하세요? 저는 라힘입니다.', bn: 'হ্যালো, আমি রহিম।', en: 'Hello, I am Rahim.' },
      { speaker: 'B', ko: '안녕하세요? 저는 민수입니다.', bn: 'হ্যালো, আমি মিনসু।', en: 'Hello, I am Minsu.' },
      { speaker: 'A', ko: '처음 뵙겠습니다.', bn: 'প্রথম পরিচয়ে আপনাকে সম্মান জানাই।', en: 'How do you do?' },
      { speaker: 'B', ko: '만나서 반갑습니다.', bn: 'আপনার সাথে দেখা হয়ে ভালো লাগল।', en: 'Nice to meet you.' },
    ] },
    { id: 'd2', title: 'Sorry, thanks, goodbye', lines: [
      { speaker: 'A', ko: '죄송합니다.', bn: 'দুঃখিত।', en: 'I am sorry.' },
      { speaker: 'B', ko: '괜찮아요.', bn: 'ঠিক আছে।', en: 'It is all right.' },
      { speaker: 'A', ko: '감사합니다. 안녕히 계세요.', bn: 'ধন্যবাদ। ভালোভাবে থাকুন।', en: 'Thank you. Goodbye.' },
      { speaker: 'B', ko: '안녕히 가세요.', bn: 'ভালোভাবে যান।', en: 'Goodbye.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '감사합니다 = ?', ['ধন্যবাদ', 'দুঃখিত', 'স্বাগতম', 'বিদায়'], 0, '감사합니다 মানে "ধন্যবাদ"।', '감사합니다 means "thank you".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean for "I am sorry".', ['감사합니다', '죄송합니다', '반갑습니다', '괜찮아요'], 1, '죄송합니다 মানে "দুঃখিত"।', '죄송합니다 means "I am sorry".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', '내일 = ?', ['আগামীকাল', 'গতকাল', 'আজ', 'এখন'], 0, '내일 মানে "আগামীকাল"।', '내일 means "tomorrow".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', 'You are leaving and your friend is staying. 안녕히 ( ).', ['가세요', '계세요', '오세요', '하세요'], 1, 'যে থেকে যাচ্ছে তাকে বলতে হয় 계세요।', 'You say 계세요 to the person who stays.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', 'You are staying and your friend is leaving. 안녕히 ( ).', ['가세요', '계세요', '오세요', '하세요'], 0, 'যে চলে যাচ্ছে তাকে বলতে হয় 가세요।', 'You say 가세요 to the person who leaves.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '만나서 반갑( ).', ['습니다', 'ㅂ니다', '았습니다', '합니다'], 0, '반갑 ব্যঞ্জনে শেষ, তাই 습니다 → 반갑습니다।', '반갑 ends in a consonant, so it takes 습니다.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', '감사하( ).', ['ㅂ니다', '습니다', 'ㅂ니까요', '어요요'], 0, '하 স্বরে শেষ, তাই ㅂ니다 → 감사합니다।', '하 ends in a vowel, so it takes ㅂ니다: 감사합니다.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 감사합니다.\nB: 괜찮아요.\nWhat does B mean?', ['It is all right (no problem)', 'Goodbye', 'I am sorry', 'Nice to meet you'], 0, 'ধন্যবাদের উত্তরে 괜찮아요 মানে "ঠিক আছে, সমস্যা নেই"।', 'In reply to thanks, 괜찮아요 means "it is all right, no problem".'),
  ],
};
