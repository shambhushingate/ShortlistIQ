import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ResumePage() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <h2 className="text-lg font-semibold">Resume Upload</h2>
        <div className="mt-3 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          Drag and drop PDF resume here
        </div>
        <div className="mt-4 rounded-xl bg-slate-100 p-3 text-sm">
          Parsing preview: skills, experience, projects extracted and normalized.
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold">Resume Score</h3>
        <p className="mt-2 text-4xl font-extrabold text-brand-500">88</p>
        <p className="mt-2 text-sm text-slate-500">AI Suggestions: Add measurable outcomes and stronger technical keywords.</p>
        <Button className="mt-4 w-full">Optimize Resume</Button>
      </Card>
    </div>
  );
}
