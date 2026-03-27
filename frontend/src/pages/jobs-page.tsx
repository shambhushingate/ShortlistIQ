import { FormEvent, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { jobs as initialJobs } from "@/services/mockData";
import { Job } from "@/services/types";

export function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setJobs((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        title,
        description,
        skillsRequired: skills.split(",").map((s) => s.trim()).filter(Boolean),
        experienceLevel: experience || "Not specified",
        applicants: 0,
        status: "Open"
      }
    ]);
    setTitle("");
    setDescription("");
    setSkills("");
    setExperience("");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-5">
      <Card className="xl:col-span-2">
        <h2 className="mb-4 text-lg font-semibold">Create Job</h2>
        <form className="space-y-3" onSubmit={onSubmit}>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Job title" />
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Job description" />
          <Input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Skills required (comma separated)" />
          <Input value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="Experience level" />
          <Button type="submit" className="w-full">Create Job</Button>
        </form>
      </Card>

      <Card className="xl:col-span-3">
        <h2 className="mb-4 text-lg font-semibold">Job List</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-slate-500">
              <tr><th className="py-2">Job Title</th><th>Applicants</th><th>Status</th></tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="py-3 font-medium">{j.title}</td>
                  <td>{j.applicants}</td>
                  <td>{j.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
