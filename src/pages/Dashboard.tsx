import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppSelector } from '@/app/hooks';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { HiArrowTrendingUp, HiBookmark, HiClock, HiSparkles } from 'react-icons/hi2';
import { PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import questions from '@/data/questions.json';
import type { Question } from '@/types';

const trend = [
  { day: 'Mon', score: 62 },
  { day: 'Tue', score: 68 },
  { day: 'Wed', score: 72 },
  { day: 'Thu', score: 70 },
  { day: 'Fri', score: 78 },
  { day: 'Sat', score: 82 },
  { day: 'Sun', score: 86 },
];

const topicMix = [
  { topic: 'React', pct: 32 },
  { topic: 'System', pct: 24 },
  { topic: 'JS', pct: 18 },
  { topic: 'Behavioral', pct: 26 },
];

const recent = (questions as Question[]).slice(0, 4);

export function Dashboard() {
  const bookmarkIds = useAppSelector((s) => s.bookmarks.ids);
  const favorites = (questions as Question[]).filter((q) => bookmarkIds.includes(q.id)).slice(0, 4);

  return (
    <PageShell
      title="Dashboard"
      subtitle="Your runway before the next loop—readiness, streak, and signal."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Interview readiness', value: '86', hint: '+6% vs last week', icon: HiSparkles, tone: 'text-emerald-400' },
          { label: 'Daily streak', value: '12 days', hint: 'Best: 21 days', icon: HiArrowTrendingUp, tone: 'text-amber-300' },
          { label: 'Questions solved', value: '148', hint: 'Last 30 days', icon: HiBookmark, tone: 'text-brand-300' },
          { label: 'Avg. session', value: '24m', hint: 'Mocks + drills', icon: HiClock, tone: 'text-fuchsia-300' },
        ].map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card hover className="border border-slate-200/40 dark:border-slate-800/80">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{c.label}</p>
                  <p className="mt-2 font-display text-3xl font-semibold text-slate-900 dark:text-white">{c.value}</p>
                  <p className="mt-1 text-xs text-slate-500">{c.hint}</p>
                </div>
                <c.icon className={`h-8 w-8 ${c.tone}`} />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border border-slate-200/50 dark:border-slate-800 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Performance trend</p>
              <p className="text-xs text-slate-500">Rolling mock & quiz scores</p>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
              Live sample data
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(148 163 184 / 0.25)" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} domain={[40, 100]} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15,23,42,0.92)',
                    border: '1px solid rgba(148,163,184,0.2)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border border-slate-200/50 dark:border-slate-800">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Topic mix</p>
          <p className="text-xs text-slate-500">Where you spend prep time</p>
          <div className="mt-4 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicMix} layout="vertical" margin={{ left: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(148 163 184 / 0.2)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="topic" width={72} stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(99,102,241,0.08)' }}
                  contentStyle={{
                    background: 'rgba(15,23,42,0.92)',
                    border: '1px solid rgba(148,163,184,0.2)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="pct" fill="#8b5cf6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border border-slate-200/50 dark:border-slate-800">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Recently viewed</p>
              <p className="text-xs text-slate-500">Pick up where you left off</p>
            </div>
            <Link to="/app/questions" className="text-xs font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Browse all
            </Link>
          </div>
          <ul className="space-y-3">
            {recent.map((q) => (
              <li key={q.id}>
                <Link
                  to={`/app/questions/${q.id}`}
                  className="group flex items-center justify-between rounded-xl border border-slate-200/60 bg-white/60 px-3 py-2 transition hover:border-brand-500/40 hover:bg-white dark:border-slate-800 dark:bg-slate-900/40 dark:hover:bg-slate-800/60"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900 group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-300">
                      {q.title}
                    </p>
                    <p className="text-xs text-slate-500">{q.technology} · {q.difficulty}</p>
                  </div>
                  <span className="text-[11px] text-slate-400">Open</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-slate-200/60 pt-4 dark:border-slate-800">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Bookmarked</p>
              <span className="text-xs text-slate-500">{bookmarkIds.length} saved</span>
            </div>
            {favorites.length === 0 ? (
              <p className="text-sm text-slate-500">Save questions from the bank to pin them here.</p>
            ) : (
              <ul className="space-y-2">
                {favorites.map((q) => (
                  <li key={q.id}>
                    <Link
                      to={`/app/questions/${q.id}`}
                      className="block truncate text-sm font-medium text-brand-600 hover:underline dark:text-brand-300"
                    >
                      {q.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>

        <Card className="border border-slate-200/50 dark:border-slate-800">
          <div className="mb-3">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Upcoming mock interview</p>
            <p className="text-xs text-slate-500">Full-stack panel · voice on</p>
          </div>
          <div className="rounded-2xl border border-dashed border-brand-500/40 bg-brand-500/5 p-5">
            <p className="text-2xl font-semibold text-slate-900 dark:text-white">Tomorrow · 6:00 PM</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Focus: system design + React deep dive</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-lg bg-white/80 px-2 py-1 text-xs font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                45 min
              </span>
              <span className="rounded-lg bg-white/80 px-2 py-1 text-xs font-medium text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                Webcam
              </span>
            </div>
            <Link
              to="/app/mock-interview"
              className="mt-4 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25"
            >
              Join waiting room
            </Link>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
