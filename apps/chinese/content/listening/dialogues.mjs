// Hand-authored beginner dialogues. Text, Pinyin and Bangla are authored for this course (needs-review).
// audioId stays null until a human recording is added to public/audio/dialogues and the manifest.
import { b, mcq, SOURCE } from '../lessons/source/helpers.mjs';

const L = (n, speaker, text, reading, en, bn) => ({ id: `${n}`, speaker, text, reading, en, bn, audioId: null });
const Q = (id, prompt, options, answer, explanation) => mcq(id, 'listening', prompt, options, answer, explanation);

export const dialogues = [
  {
    id: 'dlg-001', slug: 'greeting', title: b('Greeting a friend', 'বন্ধুকে শুভেচ্ছা'),
    situation: b('Two friends meet and ask how each other is.', 'দুই বন্ধুর দেখা হলো এবং তারা একে অপরের খবর জিজ্ঞাসা করল।'),
    lines: [
      L('dlg-001-1', 'A', '你好！', 'Nǐ hǎo!', 'Hello!', 'হ্যালো!'),
      L('dlg-001-2', 'B', '你好！你好吗？', 'Nǐ hǎo! Nǐ hǎo ma?', 'Hello! How are you?', 'হ্যালো! তুমি কেমন আছো?'),
      L('dlg-001-3', 'A', '我很好。你呢？', 'Wǒ hěn hǎo. Nǐ ne?', 'I am well. And you?', 'আমি ভালো আছি। তুমি?'),
      L('dlg-001-4', 'B', '我也很好。', 'Wǒ yě hěn hǎo.', 'I am also well.', 'আমিও ভালো আছি।'),
    ],
    questions: [
      Q('lq-001-1', b('What does B ask A?', 'B, A-কে কী জিজ্ঞাসা করে?'), ['How are you?', 'Are you a student?', 'Do you drink tea?'], 'How are you?', b('B says 你好吗？ (How are you?).', 'B বলে 你好吗？ (তুমি কেমন আছো?)।')),
      Q('lq-001-2', b('How is A?', 'A কেমন আছে?'), ['Well', 'Busy', 'Tall'], 'Well', b('A says 我很好 (I am well).', 'A বলে 我很好 (আমি ভালো আছি)।')),
      Q('lq-001-3', b('What does 你呢？ mean?', '你呢？-এর অর্থ কী?'), ['And you?', 'Who are you?', 'Are you well?'], 'And you?', b('呢 turns a repeated question into "and you?".', '呢 আগের প্রশ্ন পুনরাবৃত্তি করে "আর তুমি?" বোঝায়।')),
    ],
  },
  {
    id: 'dlg-002', slug: 'student-teacher', title: b('A student and a teacher', 'ছাত্র ও শিক্ষক'),
    situation: b('Someone asks whether the other person is a student.', 'একজন অন্যজনকে জিজ্ঞাসা করে সে ছাত্র কিনা।'),
    lines: [
      L('dlg-002-1', 'A', '你是学生吗？', 'Nǐ shì xuésheng ma?', 'Are you a student?', 'তুমি কি ছাত্র/ছাত্রী?'),
      L('dlg-002-2', 'B', '是，我是学生。你呢？', 'Shì, wǒ shì xuésheng. Nǐ ne?', 'Yes, I am a student. And you?', 'হ্যাঁ, আমি ছাত্র/ছাত্রী। তুমি?'),
      L('dlg-002-3', 'A', '我不是学生，我是老师。', 'Wǒ bú shì xuésheng, wǒ shì lǎoshī.', 'I am not a student; I am a teacher.', 'আমি ছাত্র নই, আমি শিক্ষক।'),
      L('dlg-002-4', 'B', '老师，您好！', 'Lǎoshī, nín hǎo!', 'Hello, teacher!', 'শিক্ষক, আপনাকে নমস্কার/হ্যালো!'),
    ],
    questions: [
      Q('lq-002-1', b('Is B a student?', 'B কি ছাত্র/ছাত্রী?'), ['Yes', 'No'], 'Yes', b('B answers 是，我是学生.', 'B উত্তর দেয় 是，我是学生。')),
      Q('lq-002-2', b('What is A\'s job?', 'A-র পেশা কী?'), ['Teacher', 'Student', 'Not stated'], 'Teacher', b('A says 我是老师.', 'A বলে 我是老师।')),
      Q('lq-002-3', b('Why is 不 read bú in 我不是学生?', '我不是学生-এ 不 কেন bú?'), ['It comes before a fourth-tone syllable (是)', 'It is always bú', 'It comes before a first-tone syllable'], 'It comes before a fourth-tone syllable (是)', b('不 becomes bú before another fourth tone.', 'অন্য চতুর্থ স্বরের আগে 不 হয় bú।')),
    ],
  },
  {
    id: 'dlg-003', slug: 'tea-or-water', title: b('Tea or water?', 'চা না জল?'),
    situation: b('A host offers a drink.', 'একজন আপ্যায়নকারী পানীয় অফার করে।'),
    lines: [
      L('dlg-003-1', 'A', '你喝茶吗？', 'Nǐ hē chá ma?', 'Do you drink tea?', 'তুমি কি চা পান করো?'),
      L('dlg-003-2', 'B', '我不喝茶，我喝水。', 'Wǒ bù hē chá, wǒ hē shuǐ.', 'I do not drink tea; I drink water.', 'আমি চা পান করি না, আমি জল পান করি।'),
      L('dlg-003-3', 'A', '好，这是你的水。', 'Hǎo, zhè shì nǐ de shuǐ.', 'OK, this is your water.', 'ঠিক আছে, এই নাও তোমার জল।'),
      L('dlg-003-4', 'B', '谢谢！', 'Xièxie!', 'Thank you!', 'ধন্যবাদ!'),
      L('dlg-003-5', 'A', '不客气！', 'Bú kèqi!', 'You are welcome!', 'স্বাগতম! (কোনো ব্যাপার না)'),
    ],
    questions: [
      Q('lq-003-1', b('What does B drink?', 'B কী পান করে?'), ['Water', 'Tea', 'Nothing'], 'Water', b('B says 我喝水.', 'B বলে 我喝水।')),
      Q('lq-003-2', b('Does B drink tea?', 'B কি চা পান করে?'), ['No', 'Yes'], 'No', b('B says 我不喝茶.', 'B বলে 我不喝茶।')),
      Q('lq-003-3', b('What does 不客气 reply to?', '不客气 কীসের উত্তরে বলা হয়?'), ['Thank you (谢谢)', 'Hello (你好)', 'Goodbye'], 'Thank you (谢谢)', b('不客气 means "you are welcome".', '不客气 মানে "স্বাগতম"।')),
    ],
  },
].map((d) => ({ ...d, sourceId: SOURCE, verification: 'needs-review' }));
