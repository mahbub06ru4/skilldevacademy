import { Card } from '@/components/ui/card';
import { BackupCard } from '@/pages/BackupCard';
import { usePrefs } from '@/lib/prefs-context';
import type { Prefs } from '@/lib/prefs';

function Choice<T extends string>({ legend, value, options, onChange }: {
  legend: string; value: T; options: [T, string][]; onChange: (v: T) => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([v, label]) => (
          <label key={v} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
            <input type="radio" name={legend} className="sr-only" checked={value === v} onChange={() => onChange(v)} />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Settings() {
  const { prefs, setPrefs } = usePrefs();
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card className="space-y-6">
        <Choice legend="Theme" value={prefs.theme} onChange={(theme) => setPrefs({ theme })}
          options={[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']]} />
        <Choice<Prefs['explanationLanguage']> legend="Explanation language" value={prefs.explanationLanguage}
          onChange={(explanationLanguage) => setPrefs({ explanationLanguage })}
          options={[['both', 'English + Bangla'], ['en', 'English'], ['bn', 'বাংলা']]} />
        <Choice<string> legend="Slow playback speed" value={String(prefs.slowRate)}
          onChange={(v) => setPrefs({ slowRate: Number(v) })}
          options={[['0.5', '0.5×'], ['0.6', '0.6×'], ['0.75', '0.75×']]} />
        <p className="text-sm text-muted-foreground">Preferences are saved in this browser only. They are not synchronised across devices.</p>
      </Card>
      <BackupCard />
    </div>
  );
}
