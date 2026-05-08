import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiArrowRight,
  HiBolt,
  HiCheck,
  HiSparkles,
} from 'react-icons/hi2';
import { HiCpuChip, HiBuildingOffice2, HiDocumentMagnifyingGlass } from 'react-icons/hi2';
import landingData from '@/data/landing.json';

const iconMap = {
  HiSparkles,
  HiCpuChip,
  HiBuildingOffice2,
  HiDocumentMagnifyingGlass,
} as const;

export function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />
      <div
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(148 163 184 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6">
        <div className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-sm font-bold text-white shadow-lg shadow-brand-500/40">
            P
          </span>
          PrepAI
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-300 hover:text-white"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="rounded-xl bg-gradient-to-r from-brand-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/30"
          >
            Get started
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:pt-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-brand-200 ring-1 ring-white/10"
          >
            <HiBolt className="h-3.5 w-3.5 text-amber-300" />
            AI-native interview preparation
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.55 }}
            className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Ship answers that sound{' '}
            <span className="bg-gradient-to-r from-brand-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent">
              offer-ready.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.55 }}
            className="mt-5 max-w-xl text-lg text-slate-400"
          >
            Practice with a premium SaaS workspace: curated questions, company tracks, mock panels with timers, and an
            AI coach that refines your stories in real time.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.26, duration: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-brand-600/30 transition hover:brightness-110"
            >
              Start Interview Preparation
              <HiArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/app/dashboard"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur hover:bg-white/10"
            >
              View dashboard demo
            </Link>
          </motion.div>
          <div className="mt-10 flex items-center gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <HiCheck className="h-4 w-4 text-emerald-400" /> ATS-grade resume checks
            </span>
            <span className="flex items-center gap-2">
              <HiCheck className="h-4 w-4 text-emerald-400" /> Company-specific arcs
            </span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.55 }}
          className="relative mt-14 lg:mt-0"
        >
          <div className="glass absolute -inset-4 rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] blur-0" />
          <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-black/40 backdrop-blur-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">AI Interview Assistant</p>
                <p className="font-display text-lg font-semibold text-white">Session preview</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                Live
              </span>
            </div>
            <div className="space-y-3 rounded-2xl border border-white/5 bg-slate-950/60 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-brand-200">
                  <HiSparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm text-slate-200">
                    “Tighten the impact metric in your system design answer—quantify latency and cost tradeoffs.”
                  </p>
                  <p className="mt-2 text-xs text-slate-500">Suggested follow-up • Redis caching</p>
                </div>
              </div>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
              <div className="flex gap-2">
                {['STAR polish', 'Rate limit tradeoffs', 'Simplify explanation'].map((chip) => (
                  <span key={chip} className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-slate-300">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                { k: 'Readiness', v: '86' },
                { k: 'Streak', v: '12d' },
                { k: 'Mocks', v: '7' },
              ].map((s) => (
                <div key={s.k} className="rounded-xl border border-white/5 bg-white/5 p-3">
                  <p className="text-2xl font-semibold text-white">{s.v}</p>
                  <p className="text-[11px] text-slate-500">{s.k}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 border-t border-white/5 bg-slate-950/80 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">Features</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Everything you expect from a serious prep platform
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {landingData.features.map((f, i) => {
              const Icon = iconMap[f.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/30 to-fuchsia-500/20 text-brand-100">
                    {Icon && <Icon className="h-6 w-6" />}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/5 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-semibold text-white">Loved by builders shipping offers</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {landingData.testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6">
                <p className="text-sm leading-relaxed text-slate-300">“{t.quote}”</p>
                <p className="mt-4 text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/5 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-semibold text-white">Simple pricing</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {landingData.pricing.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border p-6 ${
                  tier.highlight
                    ? 'border-brand-400/50 bg-gradient-to-b from-brand-500/25 to-slate-900/40 shadow-xl shadow-brand-500/10'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                <p className="text-sm font-medium text-slate-400">{tier.name}</p>
                <p className="mt-2 font-display text-4xl font-semibold text-white">{tier.price}</p>
                <p className="mt-1 text-sm text-slate-400">{tier.description}</p>
                <ul className="mt-6 space-y-2">
                  {tier.features.map((line) => (
                    <li key={line} className="flex items-center gap-2 text-sm text-slate-300">
                      <HiCheck className="h-4 w-4 text-emerald-400" />
                      {line}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className={`mt-6 block rounded-xl py-2.5 text-center text-sm font-semibold ${
                    tier.highlight
                      ? 'bg-white text-slate-900 hover:bg-slate-100'
                      : 'border border-white/15 text-white hover:bg-white/5'
                  }`}
                >
                  Choose {tier.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-slate-950 py-12 text-sm text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2 font-display text-slate-200">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-fuchsia-500 text-xs font-bold text-white">
              P
            </span>
            PrepAI
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/app/questions" className="hover:text-slate-300">
              Questions
            </Link>
            <Link to="/app/companies" className="hover:text-slate-300">
              Companies
            </Link>
            <Link to="/app/chat" className="hover:text-slate-300">
              AI Coach
            </Link>
            <a href="#" className="hover:text-slate-300">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-300">
              Terms
            </a>
          </div>
          <p>© {new Date().getFullYear()} PrepAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
