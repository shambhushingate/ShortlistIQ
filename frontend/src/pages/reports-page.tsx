import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ReportsPage() {
  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-xl font-bold">Evaluation Report</h2>
        <p className="mt-1 text-sm text-slate-500">Score summary and skill insights</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-slate-100 p-4"><p className="text-sm text-slate-500">Overall</p><p className="text-3xl font-bold">86</p></div>
          <div className="rounded-xl bg-slate-100 p-4"><p className="text-sm text-slate-500">Technical</p><p className="text-3xl font-bold">83</p></div>
          <div className="rounded-xl bg-slate-100 p-4"><p className="text-sm text-slate-500">Communication</p><p className="text-3xl font-bold">89</p></div>
        </div>
      </Card>
      <Card><h3 className="font-semibold">Skill Radar Chart</h3><div className="mt-2 h-48 rounded-xl bg-slate-100 p-4 text-sm text-slate-500">Radar chart placeholder</div></Card>
      <Card><h3 className="font-semibold">Strengths & Weaknesses</h3><p className="mt-2 text-sm text-slate-600">Strengths: clarity, ownership, problem solving. Weaknesses: needs deeper system design detail.</p></Card>
      <Button>Download Report</Button>
    </div>
  );
}
