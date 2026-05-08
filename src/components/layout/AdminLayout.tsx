import { NavLink, Outlet } from 'react-router-dom';
import { HiChartPie, HiTableCells, HiUsers, HiArrowLeft } from 'react-icons/hi2';

const adminNav = [
  { to: '/admin', label: 'Overview', icon: HiChartPie, end: true },
  { to: '/admin/questions', label: 'Questions', icon: HiTableCells },
  { to: '/admin/users', label: 'Users', icon: HiUsers },
];

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex">
        <aside className="sticky top-0 flex h-screen w-56 flex-col border-r border-slate-800 bg-slate-950/90 backdrop-blur">
          <div className="border-b border-slate-800 px-4 py-5">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">PrepAI</p>
            <p className="font-display text-lg font-semibold">Admin</p>
          </div>
          <nav className="flex-1 space-y-1 px-2 py-4">
            {adminNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-violet-600/20 text-violet-200' : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }`
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>
          <NavLink
            to="/app/dashboard"
            className="m-3 flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm text-slate-400 hover:border-slate-600 hover:text-slate-200"
          >
            <HiArrowLeft className="h-4 w-4" />
            Back to app
          </NavLink>
        </aside>
        <div className="min-h-screen flex-1 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
