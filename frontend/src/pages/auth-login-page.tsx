import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function AuthLoginPage() {
  const nav = useNavigate();
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold">Login</h2>
        <div className="mt-4 space-y-3">
          <Input placeholder="Email" />
          <Input placeholder="Password" type="password" />
          <Button className="w-full" onClick={() => nav("/role-selection")}>Login</Button>
          <Button variant="outline" className="w-full">Continue with Google</Button>
        </div>
        <p className="mt-4 text-sm text-slate-500">No account? <Link to="/auth/register" className="text-brand-500">Register</Link></p>
      </Card>
    </div>
  );
}
