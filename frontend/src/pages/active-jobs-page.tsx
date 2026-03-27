import { Card } from "@/components/ui/card";
import { jobs } from "@/services/mockData";

export function ActiveJobsPage() {
  return (
    <Card>
      <h2 className="mb-3 text-lg font-semibold">Active Jobs</h2>
      <table className="w-full text-sm">
        <thead className="text-left text-slate-500"><tr><th className="py-2">Title</th><th>Applicants</th><th>Status</th></tr></thead>
        <tbody>
          {jobs.map((j) => (
            <tr key={j.id} className="border-t border-slate-200"><td className="py-2">{j.title}</td><td>{j.applicants}</td><td>{j.status}</td></tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
