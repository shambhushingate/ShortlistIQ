import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6">
        <h1 className="text-xl font-extrabold text-brand-500">ShortlistIQ</h1>
        <div className="flex gap-2">
          <Link to="/auth/login"><Button variant="ghost">Login</Button></Link>
          <Link to="/auth/register"><Button>Get Started</Button></Link>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl space-y-6 px-6 pb-12">
        <Card className="bg-gradient-to-br from-brand-500 to-purple-500 text-white">
          <h2 className="text-4xl font-extrabold">Autonomous hiring, from resume to final selection</h2>
          <p className="mt-3 max-w-2xl text-sm text-white/90">AI-powered screening, matching, interviewing, and decision support for candidates and recruiters.</p>
          <div className="mt-5 flex gap-3">
            <Link to="/auth/register"><Button className="bg-white text-brand-600 hover:bg-slate-100">Start Free</Button></Link>
            <Link to="/role-selection"><Button variant="outline" className="border-white text-white hover:bg-white/10">Choose Role</Button></Link>
          </div>
        </Card>
        <div className="grid gap-4 md:grid-cols-3">
          {["Upload Resume", "AI Match Jobs", "Run Interview"].map((s, i) => (
            <Card key={s}><h3 className="font-semibold">{i + 1}. {s}</h3><p className="mt-2 text-sm text-slate-500">Step-by-step automation with enterprise controls.</p></Card>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card><h3 className="font-bold">Candidate</h3><p className="mt-2 text-sm text-slate-500">Resume scoring, job fit insights, and strict AI interview flow.</p></Card>
          <Card><h3 className="font-bold">Recruiter</h3><p className="mt-2 text-sm text-slate-500">Post jobs, track applicants, compare rankings, and accelerate hiring.</p></Card>
        </div>
      </main>
    </div>
  );
}
