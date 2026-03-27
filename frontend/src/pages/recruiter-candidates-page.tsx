import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { candidates } from "@/services/mockData";

export function RecruiterCandidatesPage() {
  return (
    <Card>
      <h2 className="mb-3 text-lg font-semibold">Candidates</h2>
      <table className="w-full text-sm">
        <thead className="text-left text-slate-500"><tr><th className="py-2">Name</th><th>Match %</th><th>Resume Score</th><th>Interview Score</th><th>AI Score</th></tr></thead>
        <tbody>
          {candidates.map((c) => (
            <tr key={c.id} className="border-t border-slate-200">
              <td className="py-2"><Link to={`/recruiter/candidate/${c.id}`} className="text-brand-600">{c.name}</Link></td>
              <td>{c.matchScore}</td>
              <td>{Math.max(70, c.matchScore - 5)}</td>
              <td>{Math.max(68, c.matchScore - 3)}</td>
              <td>{c.matchScore}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
