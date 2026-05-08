import { HiMoon, HiSun } from 'react-icons/hi2';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { toggleTheme } from '@/app/slices/themeSlice';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const mode = useAppSelector((s) => s.theme.mode);
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => dispatch(toggleTheme())}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 shadow-sm transition hover:bg-white dark:border-slate-600 dark:bg-slate-900/60 dark:text-amber-200 dark:hover:bg-slate-800 ${className}`}
    >
      {mode === 'dark' ? <HiSun className="h-5 w-5" /> : <HiMoon className="h-5 w-5" />}
    </button>
  );
}
