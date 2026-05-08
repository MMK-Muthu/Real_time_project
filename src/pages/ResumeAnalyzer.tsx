import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiDocumentArrowUp, HiChartBar, HiWrenchScrewdriver } from 'react-icons/hi2';
import { PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';

export function ResumeAnalyzer() {
  const [drag, setDrag] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <PageShell title="Resume analyzer" subtitle="ATS-style scoring and skill coverage (demo data).">
      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          layout
          onDragOver={(e) => {
            e.preventDefault();
            setDrag(true);
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            const f = e.dataTransfer.files[0];
            setFileName(f?.name ?? 'resume.pdf');
          }}
          className={`lg:col-span-2 rounded-3xl border-2 border-dashed p-10 text-center transition ${
            drag
              ? 'border-brand-500 bg-brand-500/10'
              : 'border-slate-300 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-900/40'
          }`}
        >
          <HiDocumentArrowUp className="mx-auto h-12 w-12 text-slate-400" />
          <p className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">Drag & drop your resume</p>
          <p className="mt-1 text-sm text-slate-500">PDF or DOCX · sample UI (no upload occurs)</p>
          <label className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
            Browse files
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
            />
          </label>
          {fileName && <p className="mt-4 text-sm font-medium text-brand-600 dark:text-brand-300">Loaded: {fileName}</p>}
        </motion.div>

        <Card className="border border-emerald-500/30 bg-gradient-to-b from-emerald-500/10 to-transparent">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
            <HiChartBar className="h-5 w-5" />
            <p className="text-sm font-semibold">ATS alignment score</p>
          </div>
          <p className="mt-3 font-display text-5xl font-bold text-slate-900 dark:text-white">78</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">Strong match for senior frontend IC roles.</p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-500/20">
            <motion.div className="h-full w-[78%] rounded-full bg-gradient-to-r from-emerald-400 to-brand-500" layout />
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: 'JavaScript / TypeScript', score: 92, hint: 'Depth reads senior — add one WASM or perf story.' },
          { title: 'React & ecosystem', score: 88, hint: 'Mention suspense boundaries and streaming SSR if applicable.' },
          { title: 'System design exposure', score: 64, hint: 'Add a concise scaling anecdote with metrics.' },
        ].map((s) => (
          <Card key={s.title} hover className="border border-slate-200/60 dark:border-slate-800">
            <p className="text-xs font-semibold uppercase text-slate-500">Skill signal</p>
            <p className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">{s.title}</p>
            <p className="mt-2 text-3xl font-bold text-brand-600 dark:text-brand-300">{s.score}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.hint}</p>
          </Card>
        ))}
      </div>

      <Card className="border border-slate-200/60 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <HiWrenchScrewdriver className="h-5 w-5 text-amber-500" />
          <p className="font-semibold text-slate-900 dark:text-white">Improvement suggestions</p>
        </div>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            'Quantify latency improvements (“p95 from 800ms → 210ms”).',
            'Move education below impactful experience for senior roles.',
            'Add a one-line security/privacy win if you touched PII.',
            'Tie each role bullet to a business outcome metric.',
          ].map((line) => (
            <li key={line} className="rounded-xl border border-slate-200/60 bg-slate-50/80 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-200">
              {line}
            </li>
          ))}
        </ul>
      </Card>
    </PageShell>
  );
}
