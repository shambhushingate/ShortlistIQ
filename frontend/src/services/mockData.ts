import { Application, Candidate, Job } from "./types";

export const jobs: Job[] = [
  {
    id: "j1",
    title: "Senior Frontend Engineer",
    description: "Build performant React dashboards and design systems.",
    skillsRequired: ["React", "TypeScript", "Tailwind", "Testing"],
    experienceLevel: "Senior",
    applicants: 42,
    status: "Open"
  },
  {
    id: "j2",
    title: "AI Product Manager",
    description: "Lead AI-assisted hiring workflows and experimentation.",
    skillsRequired: ["Product", "LLMs", "Analytics"],
    experienceLevel: "Mid-Senior",
    applicants: 25,
    status: "Open"
  }
];

export const candidates: Candidate[] = [
  {
    id: "c1",
    name: "Aisha Khan",
    email: "aisha@example.com",
    role: "Senior Frontend Engineer",
    skills: ["React", "TypeScript", "Tailwind", "Jest"],
    experienceYears: 6,
    matchScore: 91,
    status: "Shortlisted",
    strengths: ["Strong UI architecture", "Performance optimization"],
    weaknesses: ["Limited backend depth"]
  },
  {
    id: "c2",
    name: "Rahul Verma",
    email: "rahul@example.com",
    role: "AI Product Manager",
    skills: ["Roadmapping", "Prompting", "SQL", "Experimentation"],
    experienceYears: 5,
    matchScore: 84,
    status: "Interview",
    strengths: ["Data-driven PM", "Cross-functional communication"],
    weaknesses: ["Hands-on coding limited"]
  }
];

export const applications: Application[] = [
  { id: "a1", candidateId: "c1", jobId: "j1", stage: "Interview", updatedAt: "2026-03-25" },
  { id: "a2", candidateId: "c2", jobId: "j2", stage: "Screening", updatedAt: "2026-03-24" }
];
