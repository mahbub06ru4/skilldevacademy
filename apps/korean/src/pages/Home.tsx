import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { EXAM_NOTICE } from '@/data/exam-config';

export function Home() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="space-y-4">
        <Badge>SkillDev Academy</Badge>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
          EPS Korean Mastery <span className="text-accent">180</span>
        </h1>
        <p lang="ko" className="font-hangul text-2xl text-muted-foreground">한국어를 배우고, EPS-TOPIK을 준비하세요</p>
        <p className="max-w-2xl text-lg text-muted-foreground">Learn Korean. Prepare for EPS-TOPIK. Build Your Future.</p>
        <p lang="bn" className="font-bangla max-w-2xl text-muted-foreground">কোরিয়ান ভাষা শিখুন। EPS-TOPIK-এর জন্য প্রস্তুত হোন।</p>
        <p className="max-w-2xl">
          A 180-day Korean course for Bangladeshi learners preparing for the EPS-TOPIK test, built around the official HRD Korea
          standard textbook, in the edition made for Bangla speakers: 5 preliminary items and 55 lessons across daily-life and workplace Korean.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/curriculum" className={buttonVariants({ variant: 'primary' })}>See the course map <ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
          <Link to="/exam-format" className={buttonVariants({ variant: 'outline' })}>Exam format</Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Card className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div><h2 className="font-semibold">60 to 90 min a day</h2><p className="text-sm text-muted-foreground">One structured lesson, daily revision, weekly tests.</p></div></Card>
        <Card className="flex gap-3"><Target className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
          <div><h2 className="font-semibold">EPS-TOPIK, not TOPIK</h2><p className="text-sm text-muted-foreground">This course prepares for EPS-TOPIK. It is not TOPIK I or TOPIK II preparation.</p></div></Card>
      </section>

      <Card className="space-y-2" role="note" aria-label="Current status">
        <h2 className="font-semibold">Where this course stands</h2>
        <p className="text-sm">
          The framework, Hangul practice and the first lessons are built. <strong>All 55 numbered lessons (6 to 60) and preliminary items 3 to 5 are written as drafts</strong>; Hangul I and II are on the Hangul page,
          there is <strong>no recorded audio</strong>, and all content still needs review by Korean and Bangla speakers. Sections that are not built say so.
        </p>
        <p className="text-sm text-muted-foreground">
          This course does not promise that you will pass EPS-TOPIK or be selected for work in Korea. {EXAM_NOTICE}
        </p>
      </Card>
    </div>
  );
}
