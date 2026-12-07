import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l15';
// Lesson 15: 날씨가 맑아서 기분이 좋아요 (weather and feelings; vocabulary: weather, seasons, moods; grammar: -네요, -아서/어서).
// Adjectives that change shape (ㅂ-irregular: 덥다, 춥다) are left for the lessons on irregular verbs.
export const l15: Lesson = {
  id: U, unit: 15,
  objectives: ['Talk about the weather and the seasons', 'Say how you feel and why', 'Use -네요 for what you notice and -아서/어서 for reasons'],
  vocabulary: [
    vocab(U, 1, '날씨', 'nalssi', 'আবহাওয়া', 'weather', 'Weather', ['오늘 날씨가 맑아요.', 'আজ আবহাওয়া পরিষ্কার।', 'The weather is clear today.']),
    vocab(U, 2, '봄', 'bom', 'বসন্ত', 'spring', 'Seasons', ['봄에 날씨가 따뜻해요.', 'বসন্তে আবহাওয়া উষ্ণ।', 'The weather is warm in spring.']),
    vocab(U, 3, '여름', 'yeoreum', 'গ্রীষ্ম', 'summer', 'Seasons', ['여름에 비가 와요.', 'গ্রীষ্মে বৃষ্টি হয়।', 'It rains in summer.']),
    vocab(U, 4, '가을', 'gaeul', 'শরৎ', 'autumn', 'Seasons', ['가을에 날씨가 시원해요.', 'শরতে আবহাওয়া শীতল।', 'The weather is cool in autumn.']),
    vocab(U, 5, '겨울', 'gyeoul', 'শীত', 'winter', 'Seasons', ['겨울은 길어요.', 'শীত দীর্ঘ।', 'Winter is long.']),
    vocab(U, 6, '비', 'bi', 'বৃষ্টি', 'rain', 'Weather', ['비가 와요.', 'বৃষ্টি হচ্ছে।', 'It is raining.']),
    vocab(U, 7, '기분', 'gibun', 'মেজাজ / অনুভূতি', 'mood, feeling', 'Feelings', ['기분이 좋아요.', 'আমার ভালো লাগছে।', 'I feel good.']),
    vocab(U, 8, '맑다', 'makda', 'পরিষ্কার হওয়া', 'to be clear (weather)', 'Weather', ['날씨가 맑아요.', 'আবহাওয়া পরিষ্কার।', 'The weather is clear.']),
    vocab(U, 9, '흐리다', 'heurida', 'মেঘলা হওয়া', 'to be cloudy', 'Weather', ['날씨가 흐리고 비가 와요.', 'আবহাওয়া মেঘলা, বৃষ্টি হচ্ছে।', 'It is cloudy and rainy.']),
    vocab(U, 10, '따뜻하다', 'ttatteuthada', 'উষ্ণ হওয়া', 'to be warm', 'Weather', ['오늘 따뜻해요.', 'আজ উষ্ণ।', 'It is warm today.']),
    vocab(U, 11, '시원하다', 'siwonhada', 'শীতল হওয়া', 'to be cool, refreshing', 'Weather', ['가을은 시원해요.', 'শরৎ শীতল।', 'Autumn is cool.']),
    vocab(U, 12, '행복하다', 'haengbokhada', 'সুখী হওয়া', 'to be happy', 'Feelings', ['저는 행복해요.', 'আমি সুখী।', 'I am happy.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'Noticing: -네요', form: 'Verb or adjective stem + 네요',
      bn: 'কিছু এইমাত্র লক্ষ করে বা জেনে অবাক বা মন্তব্য করা: "...তো!" মূলের পরে 네요, স্বর বা ব্যঞ্জন যাই হোক। 아/어 বাছাই করতে হয় না।',
      en: 'Expresses something you have just noticed or found out, like "Oh, it is clear!". Add 네요 directly to the stem; there is no 아/어 choice.',
      whenToUse: 'Small talk about the weather or what you see.',
      examples: [
        { ko: '날씨가 맑네요.', bn: 'আবহাওয়া তো পরিষ্কার!', en: 'The weather is clear!', kind: 'positive' },
        { ko: '오늘 따뜻하네요.', bn: 'আজ তো উষ্ণ!', en: 'It is warm today!', kind: 'positive' },
        { ko: '비가 오네요.', bn: 'বৃষ্টি হচ্ছে দেখছি!', en: 'Oh, it is raining!', kind: 'positive' },
      ],
      commonMistakes: ['Writing 맑아네요: 네요 attaches straight to the stem: 맑네요.', 'Using it for something you have known for a long time: 네요 is for new discoveries.'],
    }),
    grammar(U, 2, {
      name: 'Because / so: -아서/어서', form: 'Stem + 아서 (last vowel ㅏ or ㅗ) / 어서 (other vowels); 하다 becomes 해서',
      bn: 'কারণ বোঝায়: "...বলে / ...তাই"। শেষ স্বর ㅏ বা ㅗ হলে 아서, অন্য হলে 어서; 하다 → 해서। কারণের অংশে অতীত 았/었 বসে না, আর পরে "চলুন"/"করুন" বসে না।',
      en: 'Gives a reason: "because". Use 아서 after a stem whose last vowel is ㅏ or ㅗ, otherwise 어서; 하다 becomes 해서. Do not put the past -았/었- inside it, and do not follow it with a request or suggestion.',
      whenToUse: 'To say why you feel something: 날씨가 맑아서 기분이 좋아요.',
      examples: [
        { ko: '날씨가 맑아서 기분이 좋아요.', bn: 'আবহাওয়া পরিষ্কার বলে ভালো লাগছে।', en: 'The weather is clear, so I feel good.', kind: 'positive' },
        { ko: '날씨가 따뜻해서 행복해요.', bn: 'আবহাওয়া উষ্ণ বলে সুখী লাগছে।', en: 'The weather is warm, so I am happy.', kind: 'positive' },
        { ko: '날씨가 흐려서 기분이 안 좋아요.', bn: 'আবহাওয়া মেঘলা বলে ভালো লাগছে না।', en: 'The weather is cloudy, so I do not feel good.', kind: 'negative' },
      ],
      commonMistakes: ['Writing 맑았아서 or 맑았어서: the past tense does not go inside 아서/어서.', 'Ending with a request: 흐려서 가세요 is wrong.'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'A clear day', lines: [
      { speaker: 'A', ko: '오늘 날씨가 맑네요.', bn: 'আজ আবহাওয়া তো পরিষ্কার।', en: 'The weather is clear today!' },
      { speaker: 'B', ko: '네, 따뜻하네요.', bn: 'হ্যাঁ, উষ্ণও তো।', en: 'Yes, and warm.' },
      { speaker: 'A', ko: '날씨가 맑아서 기분이 좋아요.', bn: 'আবহাওয়া পরিষ্কার বলে ভালো লাগছে।', en: 'The weather is clear, so I feel good.' },
      { speaker: 'B', ko: '저도 기분이 좋아요.', bn: 'আমারও ভালো লাগছে।', en: 'I feel good too.' },
    ] },
    { id: 'd2', title: 'Rain', lines: [
      { speaker: 'A', ko: '비가 오네요.', bn: 'বৃষ্টি হচ্ছে দেখছি।', en: 'Oh, it is raining.' },
      { speaker: 'B', ko: '네, 날씨가 흐려서 기분이 안 좋아요.', bn: 'হ্যাঁ, আবহাওয়া মেঘলা বলে ভালো লাগছে না।', en: 'Yes, it is cloudy, so I do not feel good.' },
      { speaker: 'A', ko: '저는 시원해서 좋아요.', bn: 'আমার শীতল লাগছে বলে ভালো লাগছে।', en: 'I like it because it is cool.' },
      { speaker: 'B', ko: '그래요?', bn: 'তাই?', en: 'Really?' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '날씨 = ?', ['আবহাওয়া', 'মেজাজ', 'বৃষ্টি', 'বসন্ত'], 0, '날씨 মানে "আবহাওয়া"।', '날씨 means "weather".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "spring".', ['여름', '봄', '가을', '겨울'], 1, '봄 মানে "বসন্ত"।', '봄 means "spring".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "to be cloudy".', ['맑다', '흐리다', '따뜻하다', '시원하다'], 1, '흐리다 মানে "মেঘলা হওয়া"; 맑다 পরিষ্কার।', '흐리다 is "cloudy"; 맑다 is "clear".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '맑다 → "Oh, it is clear!"', ['맑네요', '맑아네요', '맑어네요', '맑요'], 0, '네요 সরাসরি মূলের সাথে: 맑네요।', '네요 attaches straight to the stem: 맑네요.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '맑다 → "because it is clear"', ['맑아서', '맑어서', '맑해서', '맑서'], 0, '맑-এর শেষ স্বর ㅏ, তাই 아서।', 'The last vowel of 맑 is ㅏ, so 아서.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '따뜻하다 → "because it is warm"', ['따뜻하아서', '따뜻해서', '따뜻하어서', '따뜻하서'], 1, '하다 → 해서; 하다 ক্রিয়ার রূপ।', '하다 becomes 해서.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which is correct?', ['날씨가 흐려서 기분이 안 좋아요.', '날씨가 흐렸어서 기분이 안 좋아요.', '날씨가 흐려서 가세요.', '날씨가 흐려네서 기분이 안 좋아요.'], 0, '아서/어서-এর ভেতরে অতীত বসে না, পরে অনুরোধও না।', 'No past tense inside 아서/어서, and no request after it.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 비가 오네요.\nB: 네, 날씨가 흐려서 기분이 안 좋아요.\nHow does B feel?', ['happy', 'not good', 'tired', 'busy'], 1, '기분이 안 좋아요 = ভালো লাগছে না।', '기분이 안 좋아요 means "I do not feel good".'),
  ],
};
