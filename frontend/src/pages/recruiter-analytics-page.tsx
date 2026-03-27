import { Card } from "@/components/ui/card";

export function RecruiterAnalyticsPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card><h2 className="font-semibold">Hiring Funnel</h2><div className="mt-2 h-40 rounded-xl bg-slate-100 p-3 text-sm text-slate-500">Funnel chart placeholder</div></Card>
      <Card><h2 className="font-semibold">Candidate Comparison</h2><div className="mt-2 h-40 rounded-xl bg-slate-100 p-3 text-sm text-slate-500">Comparison chart placeholder</div></Card>
    </div>
  );
}
