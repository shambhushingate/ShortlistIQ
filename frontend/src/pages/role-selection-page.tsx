import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function RoleSelectionPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <div className="w-full max-w-4xl">
        <h2 className="mb-4 text-center text-3xl font-bold">Select Your Role</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h3 className="text-xl font-bold">Candidate</h3>
            <p className="mt-2 text-sm text-slate-500">Find best-fit roles, optimize resume, and complete AI interview.</p>
            <Link to="/candidate/dashboard"><Button className="mt-4 w-full">Continue as Candidate</Button></Link>
          </Card>
          <Card>
            <h3 className="text-xl font-bold">Recruiter</h3>
            <p className="mt-2 text-sm text-slate-500">Post jobs, evaluate talent with AI, and accelerate decisions.</p>
            <Link to="/recruiter/dashboard"><Button className="mt-4 w-full">Continue as Recruiter</Button></Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
