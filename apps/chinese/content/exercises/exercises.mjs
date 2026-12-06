// Hand-authored sentence exercises built on the grammar topics (needs-review).
// Types: translation (typed), fill-blank (choose the particle), error-correction (choose the correct sentence).
import { b, mcq, typed, SOURCE } from '../lessons/source/helpers.mjs';

const T = (id, en, bn, answers, why) => typed(id, 'writing', b(`Write in Chinese (characters or Pinyin): ${en}`, `চীনা ভাষায় লিখুন (অক্ষর বা Pinyin): ${bn}`), answers, why);
const F = (id, sentence, en, bn, options, answer, why) =>
  mcq(id, 'grammar', b(`Fill the gap to mean "${en}": ${sentence}`, `শূন্যস্থান পূরণ করুন, অর্থ "${bn}": ${sentence}`), options, answer, why);
const E = (id, options, answer, why) =>
  mcq(id, 'grammar', b('Which sentence is correct?', 'কোন বাক্যটি সঠিক?'), options, answer, why);

export const sets = [
  {
    id: 'ex-translation', type: 'translation', title: b('Translate into Chinese', 'চীনা ভাষায় অনুবাদ'),
    instructions: b('Type the sentence in Chinese characters, or in Pinyin with tone marks or numbers (for example wo3 he1 shui3).', 'বাক্যটি চীনা অক্ষরে লিখুন, অথবা স্বরচিহ্ন বা সংখ্যাসহ Pinyin-এ (যেমন wo3 he1 shui3)।'),
    questions: [
      T('eq-t-1', 'I drink water.', 'আমি জল পান করি।', ['我喝水。', 'Wǒ hē shuǐ.'], b('Subject + verb + object: 我 喝 水.', 'কর্তা + ক্রিয়া + কর্ম: 我 喝 水।')),
      T('eq-t-2', 'She is a teacher.', 'তিনি শিক্ষিকা।', ['她是老师。', 'Tā shì lǎoshī.'], b('Two nouns are linked with 是.', 'দুটি বিশেষ্য 是 দিয়ে যুক্ত হয়।')),
      T('eq-t-3', 'I am not a student.', 'আমি ছাত্র/ছাত্রী নই।', ['我不是学生。', 'Wǒ bú shì xuésheng.'], b('不 goes before 是 and is read bú.', '不 বসে 是-এর আগে এবং পড়া হয় bú।')),
      T('eq-t-4', 'Do you drink tea?', 'তুমি কি চা পান করো?', ['你喝茶吗？', 'Nǐ hē chá ma?'], b('Statement 你喝茶 + 吗 at the end.', 'বাক্য 你喝茶 + শেষে 吗।')),
      T('eq-t-5', 'He is my teacher.', 'তিনি আমার শিক্ষক।', ['他是我的老师。', 'Tā shì wǒ de lǎoshī.'], b('Owner + 的 + noun: 我的老师.', 'মালিক + 的 + বিশেষ্য: 我的老师।')),
    ],
  },
  {
    id: 'ex-fill-blank', type: 'fill-blank', title: b('Fill in the gap', 'শূন্যস্থান পূরণ'),
    instructions: b('Choose the word that completes the sentence correctly.', 'বাক্য সম্পূর্ণ করে এমন শব্দটি বাছুন।'),
    questions: [
      F('eq-f-1', '我___是学生。', 'I am not a student', 'আমি ছাত্র নই', ['不', '很', '吗'], '不', b('不 negates 是 and is read bú here.', '不 是-কে নেতিবাচক করে এবং এখানে bú পড়া হয়।')),
      F('eq-f-2', '她___高。', 'She is tall', 'সে লম্বা', ['很', '是', '吗'], '很', b('Adjectives take 很, not 是.', 'বিশেষণের সঙ্গে 很 বসে, 是 নয়।')),
      F('eq-f-3', '你喝茶___？', 'Do you drink tea?', 'তুমি কি চা পান করো?', ['吗', '的', '很'], '吗', b('吗 turns a statement into a yes/no question.', '吗 বাক্যকে হ্যাঁ/না প্রশ্নে পরিণত করে।')),
      F('eq-f-4', '这是我___书。', 'This is my book', 'এটি আমার বই', ['的', '吗', '不'], '的', b('的 links the owner and the noun.', '的 মালিক ও বিশেষ্যকে যুক্ত করে।')),
      F('eq-f-5', '我___喝茶。', 'I do not drink tea', 'আমি চা পান করি না', ['不', '吗', '的'], '不', b('不 goes before the verb 喝.', '不 ক্রিয়া 喝-এর আগে বসে।')),
      F('eq-f-6', '我___水。', 'I drink water', 'আমি জল পান করি', ['喝', '的', '很'], '喝', b('The verb comes between subject and object.', 'ক্রিয়া কর্তা ও কর্মের মাঝে বসে।')),
    ],
  },
  {
    id: 'ex-error-correction', type: 'error-correction', title: b('Find the correct sentence', 'সঠিক বাক্য খুঁজুন'),
    instructions: b('Each group has one correct sentence and common learner errors.', 'প্রতিটি দলে একটি সঠিক বাক্য এবং শিক্ষার্থীদের সাধারণ ভুল আছে।'),
    questions: [
      E('eq-e-1', ['我很高。', '我是高。', '我吗高。'], '我很高。', b('Adjectives take 很, not 是.', 'বিশেষণের সঙ্গে 很 বসে, 是 নয়।')),
      E('eq-e-2', ['你是学生吗？', '你吗是学生？', '吗你是学生？'], '你是学生吗？', b('吗 comes at the end.', '吗 শেষে বসে।')),
      E('eq-e-3', ['我没有书。', '我不有书。', '我有不书。'], '我没有书。', b('有 is negated with 没.', '有 নেতিবাচক হয় 没 দিয়ে।')),
      E('eq-e-4', ['这是我的书。', '这是书我的。', '这是的我书。'], '这是我的书。', b('Owner + 的 + noun.', 'মালিক + 的 + বিশেষ্য।')),
      E('eq-e-5', ['我喝水。', '我水喝。', '喝我水。'], '我喝水。', b('Subject + verb + object.', 'কর্তা + ক্রিয়া + কর্ম।')),
      E('eq-e-6', ['她不高。', '她不很高。', '她不是高。'], '她不高。', b('Drop 很 in negative sentences.', 'নেতিবাচক বাক্যে 很 বাদ দিন।')),
    ],
  },
].map((s) => ({ ...s, sourceId: SOURCE, verification: 'needs-review' }));
