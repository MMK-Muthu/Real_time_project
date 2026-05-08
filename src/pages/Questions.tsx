import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiBookmark, HiChevronDown, HiChevronUp, HiMagnifyingGlass } from 'react-icons/hi2';
import { PageShell } from '@/components/layout/PageShell';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { toggleBookmark } from '@/app/slices/bookmarksSlice';
import questionsData from '@/data/questions.json';
import type { Difficulty, Question } from '@/types';

const PAGE_SIZE = 4;
const allQs = questionsData as Question[];

const technologies = Array.from(new Set(allQs.map((q) => q.technology))).sort();
const companies = Array.from(new Set(allQs.map((q) => q.company).filter(Boolean))) as string[];

export function Questions() {
  const [search, setSearch] = useState('');
  const [tech, setTech] = useState('');
  const [company, setCompany] = useState('');
  const [level, setLevel] = useState('');
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const bookmarkIds = useAppSelector((s) => s.bookmarks.ids);
  const dispatch = useAppDispatch();

  const filtered = useMemo(() => {
    return allQs.filter((q) => {
      const hay = `${q.title} ${q.prompt} ${q.tags.join(' ')}`.toLowerCase();
      if (search && !hay.includes(search.toLowerCase())) return false;
      if (tech && q.technology !== tech) return false;
      if (company && q.company !== company) return false;
      if (level && q.experience !== level) return false;
      return true;
    });
  }, [search, tech, company, level]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <PageShell title="Interview questions" subtitle="Filter by stack, seniority, and hiring brand.">
      <Card className="border border-slate-200/60 dark:border-slate-800">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <HiMagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search titles, topics..."
              className="pl-9"
            />
          </div>
          <Select
            value={tech}
            onChange={(e) => {
              setTech(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All technologies</option>
            {technologies.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
          <Select
            value={level}
            onChange={(e) => {
              setLevel(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All experience levels</option>
            {(['Intern', 'Junior', 'Mid', 'Senior'] as const).map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </Select>
          <Select
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All companies</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {pageItems.map((q) => {
            const open = expanded[q.id];
            const isBm = bookmarkIds.includes(q.id);
            return (
              <motion.div
                key={q.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <Card hover className="border border-slate-200/50 dark:border-slate-800">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/app/questions/${q.id}`}
                          className="truncate font-display text-lg font-semibold text-slate-900 hover:text-brand-600 dark:text-white dark:hover:text-brand-300"
                        >
                          {q.title}
                        </Link>
                        <Badge variant={q.difficulty as Difficulty}>{q.difficulty}</Badge>
                        <span className="text-xs text-slate-500">{q.technology}</span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{q.prompt}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {q.tags.map((t) => (
                          <span key={t} className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                      <button
                        type="button"
                        onClick={() => dispatch(toggleBookmark(q.id))}
                        className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          isBm
                            ? 'border-amber-400/60 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <HiBookmark className={`h-4 w-4 ${isBm ? 'fill-current' : ''}`} />
                        {isBm ? 'Saved' : 'Save'}
                      </button>
                      <Button variant="secondary" type="button" onClick={() => setExpanded((e) => ({ ...e, [q.id]: !open }))}>
                        Answer
                        {open ? <HiChevronUp className="h-4 w-4" /> : <HiChevronDown className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-t border-slate-200/60 pt-4 dark:border-slate-700/80"
                      >
                        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{q.aiAnswer}</p>
                        <Link to={`/app/questions/${q.id}`} className="mt-3 inline-block text-sm font-semibold text-brand-600 dark:text-brand-300">
                          Open full breakdown →
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/60 pt-4 sm:flex-row dark:border-slate-800">
        <p className="text-sm text-slate-500">
          Page {currentPage} of {totalPages} · {filtered.length} results
        </p>
        <div className="flex gap-2">
          <Button variant="secondary" type="button" disabled={currentPage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
            Previous
          </Button>
          <Button variant="secondary" type="button" disabled={currentPage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
            Next
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
