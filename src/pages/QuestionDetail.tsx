import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiArrowLeft, HiBookmark, HiLightBulb } from 'react-icons/hi2';
import { PageShell } from '@/components/layout/PageShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { toggleBookmark } from '@/app/slices/bookmarksSlice';
import questionsData from '@/data/questions.json';
import type { Difficulty, Question } from '@/types';

const allQs = questionsData as Question[];

export function QuestionDetail() {
  const { id } = useParams();
  const q = allQs.find((x) => x.id === id);
  const [notes, setNotes] = useState('');
  const [aiVariant, setAiVariant] = useState<'default' | 'improve' | 'simple'>('default');
  const [busy, setBusy] = useState(false);

  const related = useMemo(() => {
    if (!q) return [];
    return q.relatedIds.map((rid) => allQs.find((x) => x.id === rid)).filter(Boolean) as Question[];
  }, [q]);

  const bookmarkIds = useAppSelector((s) => s.bookmarks.ids);
  const dispatch = useAppDispatch();
  const isBm = q && bookmarkIds.includes(q.id);

  const simulateAi = (mode: 'improve' | 'simple') => {
    setBusy(true);
    setAiVariant('default');
    setTimeout(() => {
      setAiVariant(mode);
      setBusy(false);
    }, 900);
  };

  if (!q) {
    return (
      <PageShell title="Question not found" subtitle="Check the URL or return to the bank.">
        <Link to="/app/questions" className="text-brand-600 hover:underline dark:text-brand-300">
          ← Back to questions
        </Link>
      </PageShell>
    );
  }

  const displayBody =
    aiVariant === 'improve'
      ? `${q.aiAnswer}\n\n— Refined: add a one-line recap of tradeoffs, then cite how you validated assumptions (metrics, POC, or stakeholder alignment).`
      : aiVariant === 'simple'
        ? q.aiAnswer
            .split('. ')
            .slice(0, 3)
            .join('. ') + ' (… in short: focus on the main idea, one example, and what you would measure next.)'
        : q.aiAnswer;

  return (
    <PageShell title={q.title} subtitle={`${q.technology} · ${q.company ?? 'General'} · ${q.experience}`}>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link
          to="/app/questions"
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
        >
          <HiArrowLeft className="h-4 w-4" />
          Questions
        </Link>
        <Badge variant={q.difficulty as Difficulty}>{q.difficulty}</Badge>
        <button
          type="button"
          onClick={() => dispatch(toggleBookmark(q.id))}
          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${
            isBm ? 'border-amber-400/70 bg-amber-500/15 text-amber-800 dark:text-amber-200' : 'border-slate-200 dark:border-slate-700'
          }`}
        >
          <HiBookmark className={`h-3.5 w-3.5 ${isBm ? 'fill-current' : ''}`} />
          {isBm ? 'Bookmarked' : 'Bookmark'}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <Card className="border border-slate-200/60 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Prompt</p>
            <p className="mt-2 text-base leading-relaxed text-slate-800 dark:text-slate-100">{q.prompt}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {q.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </Card>

          <Card className="border border-brand-500/20 bg-gradient-to-b from-brand-500/5 to-transparent dark:from-brand-500/10">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <HiLightBulb className="h-5 w-5 text-brand-500" />
                <p className="text-sm font-semibold text-slate-900 dark:text-white">AI-generated reference answer</p>
              </div>
              {busy && <span className="text-xs text-brand-600 dark:text-brand-300">Thinking…</span>}
            </div>
            <motion.p
              key={aiVariant + displayBody.slice(0, 40)}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200"
            >
              {displayBody}
            </motion.p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" variant="secondary" disabled={busy} onClick={() => simulateAi('improve')}>
                Improve my answer
              </Button>
              <Button type="button" variant="ghost" disabled={busy} onClick={() => simulateAi('simple')}>
                Explain in simple words
              </Button>
            </div>
          </Card>

          <Card className="border border-slate-200/60 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Private notes</p>
            <p className="text-xs text-slate-500">Stored in this session (wire to persistence later).</p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={5}
              className="mt-3 w-full rounded-xl border border-slate-200/80 bg-white/80 px-3 py-2 text-sm text-slate-900 outline-none ring-brand-500/0 transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100"
              placeholder="STAR bullets, metrics to mention, follow-ups to anticipate..."
            />
          </Card>
        </div>

        <aside className="space-y-4">
          <Card className="sticky top-24 border border-slate-200/60 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Related questions</p>
            <ul className="mt-3 space-y-2">
              {related.map((r) => (
                <li key={r.id}>
                  <Link
                    to={`/app/questions/${r.id}`}
                    className="block rounded-lg border border-transparent px-2 py-2 text-sm text-slate-700 hover:border-slate-200 hover:bg-slate-50 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800/60"
                  >
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-xl bg-slate-100/80 p-3 text-xs text-slate-600 dark:bg-slate-900/60 dark:text-slate-400">
              Tip: rehearse aloud, then compare your version to the AI reference in ≤90 seconds.
            </div>
          </Card>
        </aside>
      </div>
    </PageShell>
  );
}
