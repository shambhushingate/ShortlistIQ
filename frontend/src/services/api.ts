import { candidates, jobs } from "./mockData";
import { Candidate, Job } from "./types";
import { hasInsforgeConfig, insforge } from "./insforge";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`);
    if (!res.ok) throw new Error("Request failed");
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export function getJobs(): Promise<Job[]> {
  if (!hasInsforgeConfig || !insforge) return safeFetch<Job[]>("/jobs", jobs);
  return (async () => {
    try {
      const result = (await insforge.database.from("jobs").select()) as {
        data: unknown;
        error: unknown;
      };
      return result.error || !result.data ? jobs : (result.data as Job[]);
    } catch {
      return jobs;
    }
  })();
}

export function getCandidates(): Promise<Candidate[]> {
  if (!hasInsforgeConfig || !insforge) return safeFetch<Candidate[]>("/candidates", candidates);
  return (async () => {
    try {
      const result = (await insforge.database.from("candidates").select()) as {
        data: unknown;
        error: unknown;
      };
      return result.error || !result.data ? candidates : (result.data as Candidate[]);
    } catch {
      return candidates;
    }
  })();
}

export async function getCandidate(id: string): Promise<Candidate | null> {
  const list = await getCandidates();
  return list.find((c) => c.id === id) ?? null;
}
