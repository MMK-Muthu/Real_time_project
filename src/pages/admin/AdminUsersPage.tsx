import { Card } from '@/components/ui/Card';
import adminData from '@/data/admin.json';

export function AdminUsersPage() {
  return (
    <div className="p-8 text-slate-100">
      <h1 className="font-display text-2xl font-semibold">User management</h1>
      <p className="text-slate-400">Segments for Pro conversion, churn risk, and abuse review.</p>
      <Card className="mt-6 border border-slate-800 bg-slate-900/50 p-0 shadow-none backdrop-blur">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {adminData.users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-medium text-white">{u.name}</td>
                  <td className="px-4 py-3 text-slate-400">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs uppercase text-slate-200">{u.role}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{u.joined}</td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        u.status === 'active' ? 'text-emerald-400' : 'text-amber-400'
                      }
                    >
                      {u.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
