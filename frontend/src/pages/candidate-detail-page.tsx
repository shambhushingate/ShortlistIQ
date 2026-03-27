import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { candidates } from "@/services/mockData";

export function CandidateDetailPage() {
  const { id } = useParams();
  const candidate = useMemo(() => candidates.find((c) => c.id === id), [id]);

  if (!candidate) return <Card>Candidate not found.</Card>;

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-xl font-bold">{candidate.name}</h2>
        <p className="text-sm text-slate-500">{candidate.email}</p>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h3 className="mb-3 text-lg font-semibold">Resume Viewer</h3>
          <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            PDF preview placeholder (connect your storage/CDN URL)
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 text-lg font-semibold">AI Insights</h3>
          <Badge>{candidate.matchScore}% Match Score</Badge>
          <p className="mt-3 text-sm font-medium">Strengths</p>
          <ul className="list-disc pl-4 text-sm text-slate-600 dark:text-slate-300">
            {candidate.strengths.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p className="mt-3 text-sm font-medium">Weaknesses</p>
          <ul className="list-disc pl-4 text-sm text-slate-600 dark:text-slate-300">
            {candidate.weaknesses.map((w) => <li key={w}>{w}</li>)}
          </ul>
          <div className="mt-4 flex gap-2">
            <Button>Start Interview</Button>
            <Button variant="danger">Reject</Button>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="mb-3 text-lg font-semibold">Extracted Info</h3>
        <p><span className="font-semibold">Skills:</span> {candidate.skills.join(", ")}</p>
        <p><span className="font-semibold">Experience:</span> {candidate.experienceYears} years</p>
        <p><span className="font-semibold">Projects:</span> AI screening workflow, hiring analytics dashboard</p>
      </Card>
    </div>
  );
}
