import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { candidates } from "@/services/mockData";

export function CandidatesPage() {
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [match, setMatch] = useState("");

  const filtered = useMemo(() => {
    return candidates.filter((c) => {
      const skillMatch = skills ? c.skills.some((s) => s.toLowerCase().includes(skills.toLowerCase())) : true;
      const expMatch = experience ? c.experienceYears >= Number(experience) : true;
      const scoreMatch = match ? c.matchScore >= Number(match) : true;
      return skillMatch && expMatch && scoreMatch;
    });
  }, [experience, match, skills]);

  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold">Candidates</h2>
      <div className="mb-4 grid gap-2 md:grid-cols-3">
        <Input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Filter by skill" />
        <Input value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="Min experience (years)" />
        <Input value={match} onChange={(e) => setMatch(e.target.value)} placeholder="Min match %" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr><th className="py-2">Name</th><th>Match Score</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="border-t border-slate-200 dark:border-slate-800">
                <td className="py-3">{c.name}</td>
                <td>{c.matchScore}%</td>
                <td>{c.status}</td>
                <td className="flex gap-2 py-2">
                  <Link to={`/candidates/${c.id}`}><Button variant="outline">View</Button></Link>
                  <Link to={`/interview/${c.id}`}><Button variant="ghost">Interview</Button></Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
