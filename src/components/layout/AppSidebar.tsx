import { NavLink } from 'react-router-dom';
import {
  HiArrowRightOnRectangle,
  HiChatBubbleLeftRight,
  HiCpuChip,
  HiHomeModern,
  HiQuestionMarkCircle,
  HiUserCircle,
  HiCog6Tooth,
  HiBuildingOffice2,
  HiDocumentText,
  HiVideoCamera,
} from 'react-icons/hi2';

const nav = [
  { to: '/app/dashboard', label: 'Dashboard', icon: HiHomeModern },
  { to: '/app/questions', label: 'Questions', icon: HiQuestionMarkCircle },
  { to: '/app/mock-interview', label: 'Mock Interview', icon: HiVideoCamera },
  { to: '/app/chat', label: 'AI Coach', icon: HiChatBubbleLeftRight },
  { to: '/app/resume', label: 'Resume', icon: HiDocumentText },
  { to: '/app/companies', label: 'Companies', icon: HiBuildingOffice2 },
  { to: '/app/profile', label: 'Profile', icon: HiUserCircle },
  { to: '/app/settings', label: 'Settings', icon: HiCog6Tooth },
];

export function AppSidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200/60 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
      <div className="flex items-center gap-3 border-b border-slate-200/60 px-5 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-fuchsia-500 text-lg font-bold text-white shadow-lg shadow-brand-500/30">
          P
        </div>
        <div>
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">PrepAI</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Interview cloud</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `relative flex items-center gap-3 rounded-xl px-3 py-2.5 pl-4 text-sm font-medium transition ${
                isActive
                  ? 'bg-brand-500/15 text-brand-700 before:absolute before:left-0 before:top-1/2 before:h-8 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-brand-500 dark:text-brand-200'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
              }`
            }
          >
            <item.icon className="h-5 w-5 shrink-0 opacity-80" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-slate-200/60 p-3 dark:border-slate-800">
        <NavLink
          to="/admin"
          className="mb-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-violet-700 hover:bg-violet-500/10 dark:text-violet-200 dark:hover:bg-violet-500/15"
        >
          <HiCpuChip className="h-5 w-5" />
          Admin
        </NavLink>
        <NavLink
          to="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80"
        >
          <HiArrowRightOnRectangle className="h-5 w-5" />
          Log out
        </NavLink>
      </div>
    </aside>
  );
}
