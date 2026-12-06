import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Languages, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';

const MONTHS = [
  ['1', 'Pinyin, tones, greetings, numbers'],
  ['2', 'Pronouns, questions, family, daily activities'],
  ['3', 'Food, shopping, time, places, transport'],
  ['4', 'Grammar, listening, reading, writing'],
  ['5', 'Travel, education, work, longer dialogues'],
  ['6', 'Integrated skills, revision, mock tests'],
];

export function Home() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="space-y-4">
        <Badge>SkillDev Academy</Badge>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          Mandarin Mastery <span className="text-primary">180</span>
        </h1>
        <p lang="zh" className="font-hanzi-serif text-2xl text-muted-foreground">学中文，自信交流，连接世界</p>
        <p className="max-w-2xl text-lg text-muted-foreground">Learn Chinese. Speak Confidently. Connect Globally.</p>
        <p className="max-w-2xl">
          A structured 180-day programme from absolute beginner towards a consolidated beginner/intermediate level,
          taught in English and Bangla. This is an independent course and is not an official HSK provider.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/lesson" className={buttonVariants()}>Continue learning <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <Link to="/curriculum" className={buttonVariants({ variant: 'outline' })}>View curriculum <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          [Clock, '60–90 min a day', 'One structured lesson, daily revision.'],
          [Languages, 'Trilingual', 'Chinese, English and Bangla throughout.'],
          [Target, 'Measured outcomes', 'Weekly and monthly assessments.'],
        ].map(([Icon, t, d]) => {
          const I = Icon as typeof Clock;
          return (
            <Card key={t as string}>
              <I className="mb-2 h-6 w-6 text-primary" aria-hidden />
              <h2 className="font-semibold">{t as string}</h2>
              <p className="text-sm text-muted-foreground">{d as string}</p>
            </Card>
          );
        })}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Six-month route</h2>
        <ol className="grid gap-3 sm:grid-cols-2">
          {MONTHS.map(([n, t]) => (
            <li key={n}><Card className="flex gap-3 p-4"><span className="font-hanzi-serif text-2xl text-primary" aria-hidden>{n}</span><span className="text-sm"><span className="sr-only">Month {n}: </span>{t}</span></Card></li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          Only Days 1–3 of 180 are written so far; the rest of the route is outlined, not yet taught.
          <Link to="/curriculum" className="ml-1 inline-flex min-h-6 items-center underline">See status</Link>
        </p>
      </section>
    </div>
  );
}
