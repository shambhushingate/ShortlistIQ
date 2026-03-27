import { Card } from "@/components/ui/card";
import { applications, candidates, jobs } from "@/services/mockData";

export function CandidateDashboardPage() {
  const me = candidates[0];
  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-r from-brand-500 to-purple-500 text-white">
        <h2 className="text-2xl font-bold">Welcome back, {me.name}</h2>
        <p className="text-sm text-white/90">AI Agent Status: Active - Monitoring resume quality and role fit.</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><p className="text-sm text-slate-500">Resume Score</p><p className="text-3xl font-bold">{me.matchScore}</p></Card>
        <Card><p className="text-sm text-slate-500">Job Matches</p><p className="text-3xl font-bold">{jobs.length}</p></Card>
        <Card><p className="text-sm text-slate-500">Applications</p><p className="text-3xl font-bold">{applications.length}</p></Card>
      </div>
    </div>
  );
}
