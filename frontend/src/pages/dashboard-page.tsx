import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { candidates, jobs } from "@/services/mockData";

export function DashboardPage() {
  const shortlisted = candidates.filter((c) => c.status === "Shortlisted").length;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card><p className="text-sm text-slate-500">Total Jobs</p><h3 className="mt-2 text-2xl font-bold">{jobs.length}</h3></Card>
        <Card><p className="text-sm text-slate-500">Total Candidates</p><h3 className="mt-2 text-2xl font-bold">{candidates.length}</h3></Card>
        <Card><p className="text-sm text-slate-500">Interviews Today</p><h3 className="mt-2 text-2xl font-bold">7</h3></Card>
        <Card><p className="text-sm text-slate-500">Shortlisted</p><h3 className="mt-2 text-2xl font-bold">{shortlisted}</h3></Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold">Hiring Funnel</h2>
          <div className="space-y-3">
            {["Applied: 120", "Interview: 54", "Selected: 18"].map((item) => (
              <div key={item} className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">{item}</div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-4 text-lg font-semibold">Top Candidates</h2>
          <div className="space-y-3">
            {candidates.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <p className="font-semibold">{c.name}</p>
                <div className="mt-2 flex items-center justify-between">
                  <Badge>{c.matchScore}% match</Badge>
                  <span className="text-xs text-slate-500">{c.status}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card>
        <h2 className="mb-3 text-lg font-semibold">Recent Activity</h2>
        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <li>Job "Senior Frontend Engineer" published</li>
          <li>AI interview completed for Rahul Verma</li>
          <li>Shortlist email sent to Aisha Khan</li>
        </ul>
      </Card>
    </div>
  );
}
