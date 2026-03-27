import { Card } from "@/components/ui/card";
import { candidates } from "@/services/mockData";

export function RecruiterDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Applicants", "240"],
          ["Shortlisted", "78"],
          ["Interviews", "54"],
          ["Selected", "21"]
        ].map(([k, v]) => (
          <Card key={k}><p className="text-sm text-slate-500">{k}</p><p className="text-3xl font-bold">{v}</p></Card>
        ))}
      </div>
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Candidate Ranking</h2>
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500"><tr><th className="py-2">Name</th><th>Match %</th><th>Status</th></tr></thead>
          <tbody>
            {candidates.map((c) => (
              <tr key={c.id} className="border-t border-slate-200"><td className="py-2">{c.name}</td><td>{c.matchScore}%</td><td>{c.status}</td></tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
