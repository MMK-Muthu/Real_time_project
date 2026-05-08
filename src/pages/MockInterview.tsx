import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMicrophone, HiVideoCamera, HiArrowLeft, HiArrowRight, HiCheckCircle } from 'react-icons/hi2';
import { PageShell } from '@/components/layout/PageShell';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import questionsData from '@/data/questions.json';
import type { Difficulty, Question } from '@/types';

const pool = questionsData as Question[];
const SESSION_SECONDS = 10 * 60;

function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

export function MockInterview() {
  const navigate = useNavigate();
  const questions = useMemo(() => pool.slice(0, 8), []);
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<'live' | 'done'>('live');
  const [seconds, setSeconds] = useState(SESSION_SECONDS);
  const [recording, setRecording] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    if (phase !== 'live') return;
    const id = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setPhase('done');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const q = questions[idx];
  const progress = ((idx + 1) / questions.length) * 100;

  if (phase === 'done') {
    return (
      <PageShell title="Session complete" subtitle="Here is a sample rubric-aligned summary.">
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-xl">
          <Card className="border border-emerald-500/30 bg-gradient-to-b from-emerald-500/10 to-transparent text-center">
            <HiCheckCircle className="mx-auto h-14 w-14 text-emerald-400" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-slate-900 dark:text-white">Final score · 82 / 100</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Structure & clarity scored highest. Add one more metric to system design answers.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-left">
              {[
                ['Depth', '84'],
                ['Examples', '78'],
                ['Communication', '88'],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-slate-200/60 bg-white/60 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/50">
                  <p className="text-xs text-slate-500">{k}</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{v}</p>
                </div>
              ))}
            </div>
            <Button className="mt-8 w-full py-3" type="button" onClick={() => navigate('/app/dashboard')}>
              Back to dashboard
            </Button>
          </Card>
        </motion.div>
      </PageShell>
    );
  }

  return (
    <PageShell title="Mock interview" subtitle="Live panel layout with timer and capture controls (UI demo).">
      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="space-y-4">
          <Card className="overflow-hidden border border-slate-200/60 p-0 dark:border-slate-800">
            <div className="relative aspect-video bg-gradient-to-br from-slate-900 to-slate-800">
              <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                <div className="text-center">
                  <HiVideoCamera className="mx-auto h-12 w-12 opacity-50" />
                  <p className="mt-2 text-xs">Webcam placeholder</p>
                </div>
              </div>
              <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                Rec
              </span>
            </div>
            <div className="flex gap-2 border-t border-slate-200/60 p-3 dark:border-slate-800">
              <Button
                type="button"
                variant={recording ? 'danger' : 'secondary'}
                className="flex-1"
                onClick={() => setRecording((r) => !r)}
              >
                <HiMicrophone className="h-4 w-4" />
                {recording ? 'Stop voice' : 'Voice'}
              </Button>
            </div>
          </Card>
          <Card className="border border-slate-200/60 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase text-slate-500">Timer</p>
            <p className="mt-1 font-display text-4xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {formatTime(seconds)}
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500"
                animate={{ width: `${(seconds / SESSION_SECONDS) * 100}%` }}
              />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="border border-slate-200/60 dark:border-slate-800">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-500">
                  Question {idx + 1} / {questions.length}
                </p>
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">{q.title}</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant={q.difficulty as Difficulty}>{q.difficulty}</Badge>
                  <span className="text-xs text-slate-500">{q.technology}</span>
                </div>
              </div>
              <div className="text-right text-xs text-slate-500">
                <p>Progress</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{Math.round(progress)}%</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{q.prompt}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button variant="secondary" type="button" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
                <HiArrowLeft className="h-4 w-4" />
                Previous
              </Button>
              <Button
                type="button"
                disabled={idx >= questions.length - 1}
                variant="secondary"
                onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
              >
                Next
                <HiArrowRight className="h-4 w-4" />
              </Button>
              <Button type="button" variant="ghost" onClick={() => setShowFeedback((s) => !s)}>
                {showFeedback ? 'Hide AI feedback' : 'Show AI feedback'}
              </Button>
            </div>
          </Card>

          <AnimatePresence>
            {showFeedback && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                <Card className="border border-violet-500/30 bg-violet-500/5 dark:border-violet-400/20">
                  <p className="text-xs font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-300">AI feedback</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-200">
                    <li>Open with constraints, then propose architecture in two levels.</li>
                    <li>Mention observability: logging, metrics, traces for critical paths.</li>
                    <li>Close with a risk table: what fails first and how you detect it.</li>
                  </ul>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageShell>
  );
}
