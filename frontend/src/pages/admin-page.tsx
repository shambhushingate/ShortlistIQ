import { Card } from "@/components/ui/card";

export function AdminPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card><h3 className="font-semibold">User Management</h3><p className="mt-1 text-sm text-slate-600">Manage candidates, recruiters, and admins.</p></Card>
      <Card><h3 className="font-semibold">Job Management</h3><p className="mt-1 text-sm text-slate-600">Moderate postings and job quality controls.</p></Card>
      <Card><h3 className="font-semibold">Interview Logs</h3><p className="mt-1 text-sm text-slate-600">Audit interview sessions and policy compliance.</p></Card>
      <Card><h3 className="font-semibold">AI Monitoring & Reports</h3><p className="mt-1 text-sm text-slate-600">Track model events and generate performance reports.</p></Card>
    </div>
  );
}
