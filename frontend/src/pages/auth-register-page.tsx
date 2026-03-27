import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AuthRegisterPage() {
  const nav = useNavigate();
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold">Register</h2>
        <div className="mt-4 space-y-3">
          <Input placeholder="Full name" />
          <Input placeholder="Email" />
          <Input placeholder="Password" type="password" />
          <select className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm">
            <option>Candidate</option>
            <option>Recruiter</option>
          </select>
          <Button className="w-full" onClick={() => nav("/role-selection")}>Create Account</Button>
        </div>
      </Card>
    </div>
  );
}
