import { Card } from '@/components/ui/card';
import { EXAM_NOTICE } from '@/data/exam-config';

const LINKS: { group: string; items: { label: string; href: string }[] }[] = [
  { group: 'HRD Korea (official EPS-TOPIK portal)', items: [
    { label: 'EPS-TOPIK portal', href: 'https://epstopik.hrdkorea.or.kr/' },
    { label: 'Test schedule', href: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectSechduleDescList.do?lang=en' },
    { label: 'Announcement of test date', href: 'https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/sechduleGuideList.do?lang=en' },
    { label: 'Exam results', href: 'https://epstopik.hrdkorea.or.kr/epstopik/pass/candidate/sucessReportList.do?lang=en' },
    { label: 'Standard textbook downloads', href: 'https://epstopik.hrdkorea.or.kr/epstopik/book/std/standardBookList.do?lang=en' },
  ] },
  { group: 'BOESL (Bangladesh)', items: [
    { label: 'BOESL home', href: 'https://boesl.gov.bd/' },
    { label: 'BOESL notices', href: 'https://boesl.gov.bd/pages/notices' },
    { label: 'EPS Topik registration site', href: 'http://eps.boesl.gov.bd/' },
  ] },
];

export function EpsInfo() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Bangladesh EPS information</h1>
      <p className="text-muted-foreground">
        This course teaches Korean. Registration, dates, fees, quotas and results are decided by the official bodies below.
        This page lists links only. It shows no dates or procedures, because they change.
      </p>
      <p role="note" className="rounded-lg border border-border bg-accent-soft p-3 text-sm">{EXAM_NOTICE}</p>
      {LINKS.map((g) => (
        <Card key={g.group} className="space-y-2">
          <h2 className="font-semibold">{g.group}</h2>
          <ul className="space-y-1">
            {g.items.map((i) => (
              <li key={i.href}><a className="inline-flex min-h-6 items-center text-primary underline" href={i.href} target="_blank" rel="noreferrer">{i.label}</a></li>
            ))}
          </ul>
        </Card>
      ))}
      <p className="text-sm text-muted-foreground">
        Do not rely on brokers, coaching centres or social-media posts for rules or dates. Completing this course does not guarantee passing EPS-TOPIK or a job in Korea.
        Links checked 2026-12-07; the sites are external and may be unavailable.
      </p>
    </div>
  );
}
