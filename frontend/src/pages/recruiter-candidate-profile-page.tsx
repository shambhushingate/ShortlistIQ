import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { candidates } from "@/services/mockData";

export function RecruiterCandidateProfilePage() {
  const { id } = useParams();
  const c = candidates.find((x) => x.id === id) ?? candidates[0];
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h2 className="text-lg font-semibold">Resume & Skills</h2>
        <div className="mt-2 rounded-xl bg-slate-100 p-3 text-sm text-slate-600">Resume preview placeholder</div>
        <p className="mt-3 text-sm"><span className="font-semibold">Skills:</span> {c.skills.join(", ")}</p>
      </Card>
      <Card>
        <h2 className="text-lg font-semibold">Interview & AI Summary</h2>
        <p className="mt-2 text-sm text-slate-600">Transcript excerpt: Candidate demonstrated structured reasoning and ownership.</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
          <div className="rounded-xl bg-slate-100 p-2 text-center">Resume 86</div>
          <div className="rounded-xl bg-slate-100 p-2 text-center">Interview 84</div>
          <div className="rounded-xl bg-slate-100 p-2 text-center">AI 88</div>
        </div>
        <div className="mt-4 flex gap-2"><Button>Select</Button><Button variant="danger">Reject</Button></div>
      </Card>
    </div>
  );
}
