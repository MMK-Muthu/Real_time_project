import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import companiesData from '@/data/companies.json';

type Co = (typeof companiesData)[number];

export function Companies() {
  return (
    <PageShell title="Company-wise questions" subtitle="Archetypes for frequent hiring loops — counts are illustrative.">
      <div className="grid gap-6 md:grid-cols-2">
        {companiesData.map((c: Co, i: number) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card hover className="h-full border border-slate-200/60 dark:border-slate-800">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.accent} text-xl font-bold text-white shadow-lg`}
                >
                  {c.logoLetter}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{c.name}</h3>
                    <Link to="/app/questions" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
                      View bank →
                    </Link>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-xs text-slate-500">Catalog size</p>
                      <p className="font-semibold text-slate-900 dark:text-white">{c.totalQuestions.toLocaleString()}+</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Reports (90d)</p>
                      <p className="font-semibold text-slate-900 dark:text-white">{c.recentInterviews}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase text-slate-500">Frequent topics</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.topTopics.map((t) => (
                    <span key={t.name} className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {t.name}
                      <span className="ml-1 text-slate-400">· {t.count}</span>
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase text-slate-500">Interview experience timeline</p>
                <div className="mt-3 flex gap-2">
                  {c.timeline.map((pt) => (
                    <div
                      key={pt.month}
                      className="flex-1 rounded-xl border border-slate-200/60 bg-white/60 px-2 py-2 text-center dark:border-slate-700 dark:bg-slate-900/40"
                    >
                      <p className="text-[11px] text-slate-500">{pt.month}</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{pt.count}</p>
                      <p
                        className={`text-[10px] ${
                          pt.sentiment === 'positive'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : pt.sentiment === 'mixed'
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-slate-500'
                        }`}
                      >
                        {pt.sentiment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
