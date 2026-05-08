import type { Difficulty } from '@/types';

const difficulty: Record<
  Difficulty,
  string
> = {
  Easy: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-emerald-500/30',
  Medium: 'bg-amber-500/15 text-amber-800 dark:text-amber-200 ring-amber-500/30',
  Hard: 'bg-rose-500/15 text-rose-700 dark:text-rose-200 ring-rose-500/30',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: keyof typeof difficulty | 'neutral';
  className?: string;
}

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  const styles =
    variant === 'neutral'
      ? 'bg-slate-500/10 text-slate-700 ring-slate-500/20 dark:text-slate-200'
      : difficulty[variant as Difficulty];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
