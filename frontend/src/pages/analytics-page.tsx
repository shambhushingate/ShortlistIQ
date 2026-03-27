import { Card } from "@/components/ui/card";

export function AnalyticsPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <h2 className="mb-3 text-lg font-semibold">Hiring Success Rate</h2>
        <div className="rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 p-6 text-white">
          <p className="text-sm">Current quarter success rate</p>
          <p className="text-4xl font-bold">68%</p>
        </div>
      </Card>
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Time to Hire</h2>
        <p className="text-3xl font-bold">17 days</p>
        <p className="text-sm text-slate-500">Down from 31 days</p>
      </Card>
      <Card className="lg:col-span-3">
        <h2 className="mb-3 text-lg font-semibold">Pipeline Stats</h2>
        <div className="grid gap-3 sm:grid-cols-4">
          {[
            ["Applied", 240],
            ["Screened", 160],
            ["Interviewed", 72],
            ["Hired", 21]
          ].map(([label, count]) => (
            <div key={String(label)} className="rounded-xl bg-slate-100 p-4 text-center dark:bg-slate-800">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="text-2xl font-bold">{count}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
