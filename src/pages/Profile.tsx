import { PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Profile() {
  return (
    <PageShell title="Profile" subtitle="Public-facing details recruiters may see in exports.">
      <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Card className="border border-slate-200/60 text-center dark:border-slate-800">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-fuchsia-500 text-2xl font-bold text-white shadow-xl">
            YM
          </div>
          <p className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">Yuki Matsuda</p>
          <p className="text-sm text-slate-500">Senior Frontend Engineer · Tokyo / Remote</p>
          <Button className="mt-4 w-full" type="button" variant="secondary">
            Change avatar
          </Button>
        </Card>
        <Card className="border border-slate-200/60 dark:border-slate-800">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-medium text-slate-500">Display name</label>
              <Input defaultValue="Yuki Matsuda" className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500">Headline</label>
              <Input defaultValue="Design systems · performance · interviews" className="mt-1" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-slate-500">Portfolio URL</label>
              <Input defaultValue="https://yuki.dev" className="mt-1" />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-medium text-slate-500">Bio</label>
              <textarea
                rows={4}
                defaultValue="Helping teams ship resilient UIs with measurable performance budgets."
                className="mt-1 w-full rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100"
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button type="button" variant="secondary">
              Discard
            </Button>
            <Button type="button">Save profile</Button>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
