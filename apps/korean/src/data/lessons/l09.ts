import type { Lesson } from './types';
import { grammar, mcq, vocab } from './build';

const U = 'l09';
// Lesson 9: 가족이 몇 명이에요? (family, appearance and character; grammar: 하고, 에 for places).
export const l09: Lesson = {
  id: U, unit: 9,
  objectives: ['Talk about your family and how many people it has', 'Say who and what is where with 하고 and 에', 'Describe a person in simple words'],
  vocabulary: [
    vocab(U, 1, '가족', 'gajok', 'পরিবার', 'family', 'Family', ['가족이 몇 명이에요?', 'পরিবারে কয়জন?', 'How many people are in your family?']),
    vocab(U, 2, '아버지', 'abeoji', 'বাবা', 'father', 'Family', ['아버지가 방글라데시에 있어요.', 'বাবা বাংলাদেশে আছেন।', 'My father is in Bangladesh.']),
    vocab(U, 3, '어머니', 'eomeoni', 'মা', 'mother', 'Family', ['어머니가 집에 있어요.', 'মা বাড়িতে আছেন।', 'My mother is at home.']),
    vocab(U, 4, '부모님', 'bumonim', 'বাবা-মা', 'parents', 'Family', ['부모님이 방글라데시에 있어요.', 'বাবা-মা বাংলাদেশে আছেন।', 'My parents are in Bangladesh.']),
    vocab(U, 5, '동생', 'dongsaeng', 'ছোট ভাই/বোন', 'younger brother or sister', 'Family', ['동생이 한국에 있어요.', 'ছোট ভাই কোরিয়ায় আছে।', 'My younger brother is in Korea.']),
    vocab(U, 6, '아이', 'ai', 'শিশু / সন্তান', 'child', 'Family', ['아이가 집에 있어요.', 'শিশুটি বাড়িতে আছে।', 'The child is at home.']),
    vocab(U, 7, '명', 'myeong', '...জন (মানুষ গোনার একক)', 'counter for people', 'Counting', ['네 명이에요.', 'চারজন।', 'There are four.']),
    vocab(U, 8, '집', 'jip', 'বাড়ি', 'home, house', 'Places', ['동생이 집에 있어요.', 'ছোট ভাই বাড়িতে আছে।', 'My younger brother is at home.']),
    vocab(U, 9, '있다', 'itda', 'আছে', 'to be (there), to have', 'Verbs', ['가족이 있어요.', 'পরিবার আছে।', 'I have a family.']),
    vocab(U, 10, '크다', 'keuda', 'বড় / লম্বা', 'to be big, tall', 'Appearance', ['동생은 키가 크고 친절해요.', 'ছোট ভাই লম্বা ও বন্ধুসুলভ।', 'My younger brother is tall and kind.']),
    vocab(U, 11, '작다', 'jakda', 'ছোট / বেঁটে', 'to be small, short', 'Appearance', ['아이가 작아요.', 'শিশুটি ছোট।', 'The child is small.']),
    vocab(U, 12, '친절하다', 'chinjeolhada', 'বন্ধুসুলভ / ভদ্র', 'to be kind', 'Character', ['아버지가 친절해요.', 'বাবা ভদ্র ও দয়ালু।', 'My father is kind.']),
  ],
  grammar: [
    grammar(U, 1, {
      name: 'And / with: 하고', form: 'Noun + 하고 + Noun',
      bn: 'দুটি বিশেষ্যকে "এবং / সাথে" দিয়ে জোড়া লাগায়। প্রথম বিশেষ্যের পরে 하고 বসে। ব্যঞ্জন বা স্বর যাই হোক, রূপ একই।',
      en: 'Joins two nouns, like "and". It goes right after the first noun and does not change after a consonant or a vowel.',
      whenToUse: 'To list family members or things: 아버지하고 어머니.',
      examples: [
        { ko: '아버지하고 어머니가 있어요.', bn: 'বাবা এবং মা আছেন।', en: 'I have a father and a mother.', kind: 'positive' },
        { ko: '부모님하고 동생이 집에 있어요.', bn: 'বাবা-মা এবং ছোট ভাই বাড়িতে আছে।', en: 'My parents and my younger brother are at home.', kind: 'positive' },
        { ko: '가족이 몇 명이에요?', bn: 'পরিবারে কয়জন?', en: 'How many people are in your family?', kind: 'question' },
      ],
      commonMistakes: ['Putting 하고 before the first noun: say 아버지하고 어머니, not 하고 아버지 어머니.', 'People are counted with 명, not 개: 네 명, not 네 개.'],
    }),
    grammar(U, 2, {
      name: 'Place marker 에 with 있다/없다', form: 'Place + 에 + 있어요 / 없어요',
      bn: 'কেউ বা কিছু কোথায় আছে বোঝাতে স্থানের পরে 에 বসে, তারপর 있어요 (আছে) বা 없어요 (নেই)।',
      en: 'Marks the place where someone or something is. After the place, add 에, then 있어요 ("is there") or 없어요 ("is not there").',
      whenToUse: 'To say where family members are, or where something is.',
      examples: [
        { ko: '부모님이 방글라데시에 있어요.', bn: 'বাবা-মা বাংলাদেশে আছেন।', en: 'My parents are in Bangladesh.', kind: 'positive' },
        { ko: '동생이 집에 있어요.', bn: 'ছোট ভাই বাড়িতে আছে।', en: 'My younger brother is at home.', kind: 'positive' },
        { ko: '아버지가 어디에 있어요?', bn: 'বাবা কোথায় আছেন?', en: 'Where is your father?', kind: 'question' },
      ],
      commonMistakes: ['Leaving out 에: say 집에 있어요, not 집 있어요.', 'Using 있어요 only for things you "have": it also means "is there".'],
    }),
  ],
  dialogues: [
    { id: 'd1', title: 'My family', lines: [
      { speaker: 'A', ko: '가족이 몇 명이에요?', bn: 'আপনার পরিবারে কয়জন?', en: 'How many people are in your family?' },
      { speaker: 'B', ko: '네 명이에요. 아버지하고 어머니하고 동생이 있어요.', bn: 'চারজন। বাবা, মা এবং ছোট ভাই আছে।', en: 'Four. I have a father, a mother and a younger brother.' },
      { speaker: 'A', ko: '가족이 어디에 있어요?', bn: 'আপনার পরিবার কোথায় আছে?', en: 'Where is your family?' },
      { speaker: 'B', ko: '방글라데시에 있어요.', bn: 'বাংলাদেশে আছে।', en: 'They are in Bangladesh.' },
    ] },
    { id: 'd2', title: 'My younger brother', lines: [
      { speaker: 'A', ko: '동생이 있어요?', bn: 'আপনার ছোট ভাই/বোন আছে?', en: 'Do you have a younger brother or sister?' },
      { speaker: 'B', ko: '네, 한 명 있어요. 동생은 키가 커요.', bn: 'হ্যাঁ, একজন আছে। সে লম্বা।', en: 'Yes, one. He is tall.' },
      { speaker: 'A', ko: '동생이 친절해요?', bn: 'সে কি ভদ্র?', en: 'Is he kind?' },
      { speaker: 'B', ko: '네, 친절해요.', bn: 'হ্যাঁ, ভদ্র।', en: 'Yes, he is kind.' },
    ] },
  ],
  questions: [
    mcq(U, 1, 'vocabulary', 'vocabulary', '가족 = ?', ['পরিবার', 'বন্ধু', 'বাড়ি', 'বাবা'], 0, '가족 মানে "পরিবার"।', '가족 means "family".'),
    mcq(U, 2, 'vocabulary', 'vocabulary', 'Choose the Korean word for "parents".', ['동생', '아이', '부모님', '가족'], 2, '부모님 মানে "বাবা-মা"।', '부모님 means "parents".'),
    mcq(U, 3, 'vocabulary', 'vocabulary', 'Choose the Korean word for "younger brother or sister".', ['동생', '아이', '아버지', '어머니'], 0, '동생 মানে "ছোট ভাই/বোন"।', '동생 means "younger sibling".'),
    mcq(U, 4, 'grammar', 'vocabulary-grammar', '아버지( ) 어머니가 있어요.', ['하고', '에', '를', '가'], 0, '"এবং" বোঝাতে 하고।', '"And" between two nouns is 하고.'),
    mcq(U, 5, 'grammar', 'vocabulary-grammar', '부모님이 방글라데시( ) 있어요.', ['에', '하고', '를', '이'], 0, 'অবস্থান বোঝাতে 에।', 'A place where someone is takes 에.'),
    mcq(U, 6, 'grammar', 'vocabulary-grammar', '가족이 몇 ( )이에요?', ['명', '개', '시', '분'], 0, 'মানুষ গোনার একক 명; 개 জিনিসের জন্য।', 'People are counted with 명; 개 is for things.'),
    mcq(U, 7, 'grammar', 'vocabulary-grammar', 'Which means "My parents and my younger brother are at home."?', ['부모님하고 동생이 집에 있어요.', '부모님에 동생이 집하고 있어요.', '부모님하고 동생을 집에 있어요.', '부모님이 동생하고 집을 있어요.'], 0, '하고 দুই বিশেষ্য জোড়ে, 에 স্থান বোঝায়।', '하고 joins the two nouns and 에 marks the place.'),
    mcq(U, 8, 'reading', 'practical-data', 'A: 가족이 몇 명이에요?\nB: 네 명이에요. 아버지하고 어머니하고 동생이 있어요.\nHow many people are in B\'s family?', ['2', '3', '4', '5'], 2, '네 명 = চারজন।', '네 명 means four people.'),
  ],
};
