import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { NavItem } from '@/app/nav';

/** Honest status page for sections whose real implementation lands in a later phase. */
export function ComingSoon({ item }: { item: NavItem }) {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{item.label}</h1>
      <p className="text-muted-foreground">{item.blurb}</p>
      <Card className="space-y-2">
        <Badge>Not built yet</Badge>
        <p className="text-sm">This section is scheduled for <strong>Phase {item.phase}</strong>. It contains no content or functionality yet.</p>
      </Card>
    </div>
  );
}
