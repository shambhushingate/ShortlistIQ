import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { jobs } from "@/services/mockData";

export function JobMatchPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Card className="lg:col-span-3">
        <h3 className="font-semibold">Filters</h3>
        <p className="mt-2 text-sm text-slate-500">Role, skill, location, and experience filters.</p>
      </Card>
      <div className="space-y-4 lg:col-span-9">
        {jobs.map((j, i) => (
          <Card key={j.id} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Company {i + 1}</p>
              <h3 className="text-lg font-semibold">{j.title}</h3>
              <p className="text-sm text-slate-500">Skills: {j.skillsRequired.join(", ")}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-extrabold text-brand-500">{88 - i * 6}%</p>
              <Button className="mt-2">Apply</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
