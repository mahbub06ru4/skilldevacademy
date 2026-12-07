import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useLangs } from '@/features/lessons/show';

interface Row { topic: string; en: string; bn: string; ko: string; bnEx: string }
const SAME: Row[] = [
  { topic: 'Word order', en: 'Both put the verb last: subject, object, verb.', bn: 'দুটি ভাষাতেই ক্রিয়া বাক্যের শেষে বসে: কর্তা, কর্ম, ক্রিয়া।', ko: '나는 커피를 마신다.', bnEx: 'আমি কফি পান করি।' },
  { topic: 'Describing words come first', en: 'An adjective sits before the noun it describes.', bn: 'বিশেষণ বিশেষ্যের আগে বসে।', ko: '맛있는 음식', bnEx: 'সুস্বাদু খাবার' },
  { topic: 'Particles come after the noun', en: 'Korean uses postpositions, like Bangla endings such as -তে. English uses "in" before the noun.', bn: 'কোরিয়ানে বিভক্তি শব্দের পরে বসে, যেমন বাংলার "-তে"।', ko: '집에서', bnEx: 'বাড়িতে' },
  { topic: 'Owner before owned', en: 'The owner comes first, then the thing owned.', bn: 'যার জিনিস সে আগে, জিনিস পরে।', ko: '친구의 가방', bnEx: 'বন্ধুর ব্যাগ' },
  { topic: 'Main verb before helper', en: 'The main verb comes before the helping verb, the reverse of English.', bn: 'মূল ক্রিয়া আগে, সহায়ক ক্রিয়া পরে।', ko: '가고 싶다', bnEx: 'যেতে চাই' },
  { topic: 'Tense by endings', en: 'Both show past and present by endings added to the verb stem.', bn: 'দুটি ভাষাতেই ক্রিয়ার মূলের পরে প্রত্যয় যোগ করে কাল বোঝানো হয়।', ko: '밥을 먹었다.', bnEx: 'আমি ভাত খেয়েছি।' },
];
const DIFF: Row[] = [
  { topic: 'Saying "not"', en: 'Bangla puts না after the verb. Korean can put 안 before the verb, or add -지 않다 to it.', bn: 'বাংলায় "না" ক্রিয়ার পরে। কোরিয়ানে "안" ক্রিয়ার আগে, অথবা "-지 않다" ক্রিয়ার সাথে।', ko: '안 간다 / 가지 않는다', bnEx: 'যাই না' },
  { topic: 'Adjectives change form', en: 'A Korean adjective changes depending on whether it comes before a noun or ends the sentence. A Bangla adjective stays the same.', bn: 'কোরিয়ানে বিশেষণ বিশেষ্যের আগে বসলে এক রূপ, বাক্যের শেষে বসলে অন্য রূপ। বাংলায় বদলায় না।', ko: '좋은 사람 / 사람이 좋다', bnEx: 'ভালো মানুষ / মানুষটা ভালো' },
  { topic: 'Respect', en: 'Korean keeps the pronoun and adds a respect ending to the verb (-(으)시-). Bangla changes the pronoun (সে, তিনি) as well.', bn: 'কোরিয়ানে সর্বনাম একই থাকে, ক্রিয়ার সাথে সম্মানসূচক প্রত্যয় যোগ হয়। বাংলায় সর্বনামও বদলায় (সে, তিনি)।', ko: '선생님이 오세요.', bnEx: 'শিক্ষক আসেন।' },
];
const SOUNDS: { topic: string; en: string; bn: string; ex?: string }[] = [
  { topic: 'The vowel ㅡ', en: 'Bangla has no vowel like ㅡ. Practise it with lips spread, not rounded.', bn: 'বাংলায় ㅡ-এর মতো স্বর নেই। ঠোঁট গোল না করে চেপে রেখে উচ্চারণ করুন।' },
  { topic: 'One letter for r and l', en: 'ㄹ is one letter. Between vowels it sounds like r; at the end of a syllable it sounds like l.', bn: 'বাংলায় র আর ল আলাদা, কোরিয়ানে ㄹ একটাই। স্বরের মাঝে "র", শেষে "ল" এর মতো।' },
  { topic: 'Three kinds of consonant', en: 'Korean splits many consonants into plain, tense and aspirated (ㄱ ㄲ ㅋ). Bangla splits them into voiced and unvoiced instead. See the Hangul page.', bn: 'কোরিয়ানে ব্যঞ্জন তিন ধরনের: সাধারণ, টানটান (ㄲ) ও মহাপ্রাণ (ㅋ)। বাংলায় ঘোষ ও অঘোষ। হাঙ্গুল পাতা দেখুন।' },
  { topic: 'Seven final sounds', en: 'At the end of a syllable the breath stops and only 7 sounds are possible. ㄱ, ㄲ and ㅋ all sound the same there.', bn: 'শব্দাংশের শেষে নিঃশ্বাস থেমে যায়, মাত্র ৭টি ধ্বনি হয়। শেষে ㄱ, ㄲ, ㅋ সবই একই শোনায়।', ex: 'ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ' },
  { topic: 'Final consonant moves forward', en: 'If the next syllable starts with the silent ㅇ, the final consonant moves onto it: 밥이 is said 바비. Bangla does this too (নাম + এর = নামের).', bn: 'পরের অক্ষর ㅇ দিয়ে শুরু হলে আগের শেষ ব্যঞ্জন সামনে এসে যায়: 밥이 → 바비। বাংলাতেও হয়: নাম + এর = নামের।', ex: '밥이 → 바비' },
  { topic: 'Spelling is not the sound', en: 'Korean always writes the original form but says the changed one: 막내 is said 망내. Bangla sometimes writes the changed form.', bn: 'কোরিয়ানে সবসময় মূল রূপ লেখা হয়, কিন্তু বলা হয় বদলানো রূপে: 막내 → 망내।', ex: '막내 → 망내' },
];

export function BanglaKorean() {
  const l = useLangs();
  const table = (rows: Row[], cap: string) => (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{cap}</caption>
        <thead><tr className="border-b border-border"><th scope="col" className="py-1 pr-3">Topic</th><th scope="col" className="pr-3">Explanation</th><th scope="col" className="pr-3">Korean</th><th scope="col">বাংলা</th></tr></thead>
        <tbody>{rows.map((r) => (
          <tr key={r.topic} className="border-b border-border/60 align-top">
            <th scope="row" className="py-2 pr-3 font-semibold">{r.topic}</th>
            <td className="pr-3">{r.en}{l.bn && <span lang="bn" className="font-bangla block text-primary">{r.bn}</span>}</td>
            <td lang="ko" className="font-hangul pr-3 text-lg">{r.ko}</td>
            <td lang="bn" className="font-bangla">{r.bnEx}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Bangla and Korean compared</h1>
        <p className="text-muted-foreground">Korean is closer to Bangla than to English in sentence structure. Knowing where they match, and where they differ, saves time.</p>
        <Badge>Draft, needs review</Badge>
        <p className="text-sm text-muted-foreground">The points follow the comparison chapter of the HRD Korea Bangla self-study textbook. The wording and examples are ours, and the Bangla is a draft that needs a Bangla and Korean speaker to check it.</p>
      </header>
      <section aria-labelledby="same" className="space-y-2"><h2 id="same" className="text-lg font-semibold">Where they are alike</h2>{table(SAME, 'Where Bangla and Korean are alike')}</section>
      <section aria-labelledby="diff" className="space-y-2"><h2 id="diff" className="text-lg font-semibold">Where they differ in grammar</h2>{table(DIFF, 'Grammar differences')}</section>
      <section aria-labelledby="snd" className="space-y-2">
        <h2 id="snd" className="text-lg font-semibold">Sounds that need attention</h2>
        <ul className="grid gap-2 sm:grid-cols-2">{SOUNDS.map((s) => (
          <li key={s.topic}><Card className="h-full space-y-1 p-3 text-sm">
            <h3 className="font-semibold">{s.topic}</h3>
            <p>{s.en}</p>
            {l.bn && <p lang="bn" className="font-bangla text-primary">{s.bn}</p>}
            {s.ex && <p lang="ko" className="font-hangul text-lg">{s.ex}</p>}
          </Card></li>
        ))}</ul>
        <p className="text-sm text-muted-foreground">There is no recorded audio in this course yet. Learn these sounds from a native speaker or the official recordings.</p>
      </section>
    </div>
  );
}
