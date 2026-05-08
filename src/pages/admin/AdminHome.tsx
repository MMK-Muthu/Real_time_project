import { Card } from '@/components/ui/Card';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import adminData from '@/data/admin.json';

const growth = [
  { w: 'W1', mau: 14.2 },
  { w: 'W2', mau: 15.1 },
  { w: 'W3', mau: 16.3 },
  { w: 'W4', mau: 17.0 },
  { w: 'W5', mau: 18.4 },
];

export function AdminHome() {
  return (
    <div className="p-8 text-slate-100">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Overview</p>
        <h1 className="font-display text-3xl font-semibold">Platform analytics</h1>
        <p className="text-slate-400">Synthetic admin telemetry — wire to your backend later.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {adminData.metrics.map((m) => (
          <Card key={m.label} className="border border-slate-800 bg-slate-900/60 text-slate-100 shadow-none backdrop-blur">
            <p className="text-xs uppercase tracking-wide text-slate-500">{m.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-white">{m.value}</p>
            <p className="text-sm text-emerald-400">{m.delta} vs prior period</p>
          </Card>
        ))}
      </div>
      <Card className="mt-8 border border-slate-800 bg-slate-900/50 p-6 text-slate-100 shadow-none">
        <p className="text-sm font-semibold text-white">Weekly active learners</p>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={growth}>
              <defs>
                <linearGradient id="admG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(51 65 85 / 0.5)" vertical={false} />
              <XAxis dataKey="w" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(51,65,85,0.6)', borderRadius: 12 }}
              />
              <Area type="monotone" dataKey="mau" stroke="#a78bfa" strokeWidth={2} fillOpacity={1} fill="url(#admG)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
