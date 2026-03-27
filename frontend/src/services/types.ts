export type Job = {
  id: string;
  title: string;
  description: string;
  skillsRequired: string[];
  experienceLevel: string;
  applicants: number;
  status: "Open" | "Closed";
};

export type Candidate = {
  id: string;
  name: string;
  email: string;
  role: string;
  skills: string[];
  experienceYears: number;
  matchScore: number;
  status: "Applied" | "Interview" | "Shortlisted" | "Rejected";
  strengths: string[];
  weaknesses: string[];
};

export type InterviewMessage = {
  id: string;
  speaker: "ai" | "candidate";
  text: string;
};

export type UserRole = "candidate" | "recruiter" | "admin";

export type Application = {
  id: string;
  candidateId: string;
  jobId: string;
  stage: "Applied" | "Screening" | "Interview" | "Selected" | "Rejected";
  updatedAt: string;
};
