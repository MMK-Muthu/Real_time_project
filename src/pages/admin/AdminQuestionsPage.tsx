import { Card } from '@/components/ui/Card';
import adminData from '@/data/admin.json';

export function AdminQuestionsPage() {
  return (
    <div className="p-8 text-slate-100">
      <h1 className="font-display text-2xl font-semibold">Questions management</h1>
      <p className="text-slate-400">Approve edits, tag difficulty, route to company bundles.</p>
      <Card className="mt-6 border border-slate-800 bg-slate-900/50 p-0 shadow-none backdrop-blur">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Technology</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {adminData.questionsAdmin.map((q) => (
                <tr key={q.id} className="hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">{q.id}</td>
                  <td className="px-4 py-3 font-medium text-white">{q.title}</td>
                  <td className="px-4 py-3 text-slate-300">{q.technology}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-semibold text-violet-200">
                      {q.difficulty}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{q.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
