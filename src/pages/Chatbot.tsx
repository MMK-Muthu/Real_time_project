import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiPaperAirplane, HiSparkles } from 'react-icons/hi2';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type Msg = { id: string; role: 'user' | 'assistant'; text: string };

const threads = [
  { id: 't1', title: 'STAR for leadership conflict', updatedAt: 'Today' },
  { id: 't2', title: 'Explain CAP in ELI5', updatedAt: 'Yesterday' },
  { id: 't3', title: 'Rate limiters deep dive', updatedAt: 'Mon' },
];

const suggestions = [
  'Give me a tight STAR for a production outage I owned.',
  'What follow-ups will I get on this React answer?',
  'Mock a Google-style estimation prompt with hints only.',
  'Critique my resume bullet about latency wins.',
];

export function Chatbot() {
  const [activeThread, setActiveThread] = useState(threads[0].id);
  const [messages, setMessages] = useState<Msg[]>([
    { id: 'm0', role: 'assistant', text: 'Hi — I am your PrepAI coach. Ask for rewrites, follow-up forecasts, or drills.' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { id: crypto.randomUUID(), role: 'user', text: text.trim() };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text:
            'Here is a structured upgrade: (1) anchor on the business outcome, (2) cite a metric or proxy, (3) end with what you would verify next. Want me to compress this to 45 seconds spoken?',
        },
      ]);
    }, 1200);
  };

  return (
    <div className="flex min-h-[calc(100vh-0px)] flex-col bg-slate-50 dark:bg-slate-950">
      <header className="flex items-center justify-between border-b border-slate-200/60 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-sm font-bold text-white">
            P
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">AI Interview Coach</p>
            <p className="text-xs text-slate-500">ChatGPT-inspired layout · sample replies</p>
          </div>
        </div>
        <ThemeToggle />
      </header>
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-60 shrink-0 border-r border-slate-200/60 dark:border-slate-800 md:block">
          <div className="p-3">
            <Button className="w-full" type="button" variant="secondary" onClick={() => setMessages([messages[0]])}>
              New chat
            </Button>
          </div>
          <nav className="space-y-1 px-2 pb-4">
            {threads.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveThread(t.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                  activeThread === t.id
                    ? 'bg-slate-200/80 font-medium text-slate-900 dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900/70'
                }`}
              >
                <p className="truncate">{t.title}</p>
                <p className="text-[11px] text-slate-400">{t.updatedAt}</p>
              </button>
            ))}
          </nav>
        </aside>
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-8">
            <div className="mx-auto max-w-3xl space-y-3">
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                        m.role === 'user'
                          ? 'bg-gradient-to-br from-brand-600 to-violet-600 text-white'
                          : 'glass border border-slate-200/60 text-slate-800 dark:border-slate-700 dark:text-slate-100'
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="glass flex items-center gap-2 rounded-2xl border border-slate-200/60 px-4 py-2 text-xs text-slate-500 dark:border-slate-700">
                    <span className="flex gap-1">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
                      <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400 [animation-delay:150ms]" />
                      <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400 [animation-delay:300ms]" />
                    </span>
                    Assistant is typing…
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>
          </div>
          <div className="border-t border-slate-200/60 bg-white/70 px-4 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
            <div className="mx-auto max-w-3xl">
              <p className="mb-2 flex items-center gap-1 text-xs font-medium text-slate-500">
                <HiSparkles className="h-3.5 w-3.5 text-amber-400" />
                Suggested prompts
              </p>
              <div className="mb-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:border-brand-400/50 hover:bg-brand-500/5 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Message PrepAI coach…"
                  className="flex-1"
                />
                <Button type="submit" className="px-4" disabled={typing}>
                  <HiPaperAirplane className="h-5 w-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
