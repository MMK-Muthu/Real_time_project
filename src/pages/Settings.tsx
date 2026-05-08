import { PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setTheme } from '@/app/slices/themeSlice';

export function Settings() {
  const mode = useAppSelector((s) => s.theme.mode);
  const dispatch = useAppDispatch();

  return (
    <PageShell title="Settings" subtitle="Appearance, notifications, and session defaults.">
      <Card className="border border-slate-200/60 dark:border-slate-800">
        <p className="font-semibold text-slate-900 dark:text-white">Appearance</p>
        <p className="text-sm text-slate-500">Dark / light aligned with GitHub-style dark and Notion-like spacing.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <ThemeToggle />
          <div className="flex gap-2">
            <Button type="button" variant={mode === 'light' ? 'primary' : 'secondary'} onClick={() => dispatch(setTheme('light'))}>
              Light
            </Button>
            <Button type="button" variant={mode === 'dark' ? 'primary' : 'secondary'} onClick={() => dispatch(setTheme('dark'))}>
              Dark
            </Button>
          </div>
        </div>
      </Card>
      <Card className="border border-slate-200/60 dark:border-slate-800">
        <p className="font-semibold text-slate-900 dark:text-white">Notifications</p>
        <div className="mt-4 space-y-3">
          {['Mock reminders', 'New company tracks', 'Weekly readiness digest'].map((label) => (
            <label key={label} className="flex items-center justify-between rounded-xl border border-slate-200/60 px-3 py-2 dark:border-slate-700">
              <span className="text-sm text-slate-700 dark:text-slate-200">{label}</span>
              <input type="checkbox" defaultChecked className="rounded border-slate-400" />
            </label>
          ))}
        </div>
      </Card>
      <Card className="border border-slate-200/60 dark:border-slate-800">
        <p className="font-semibold text-slate-900 dark:text-white">Session defaults</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Default mock length
            <select className="mt-1 w-full rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900/60">
              <option>30 minutes</option>
              <option>45 minutes</option>
              <option>60 minutes</option>
            </select>
          </label>
          <label className="text-sm text-slate-600 dark:text-slate-300">
            Preferred voice
            <select className="mt-1 w-full rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900/60">
              <option>Balanced</option>
              <option>Concise</option>
              <option>Story-first</option>
            </select>
          </label>
        </div>
        <Button className="mt-6" type="button">
          Save preferences
        </Button>
      </Card>
    </PageShell>
  );
}
