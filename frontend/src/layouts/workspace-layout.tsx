import { Link, NavLink, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { UserRole } from "@/services/types";

type NavItem = { to: string; label: string };

const candidateNav: NavItem[] = [
  { to: "/candidate/dashboard", label: "Dashboard" },
  { to: "/candidate/resume", label: "My Resume" },
  { to: "/candidate/matches", label: "Job Matches" },
  { to: "/candidate/applications", label: "Applications" },
  { to: "/candidate/interview", label: "AI Interview" },
  { to: "/candidate/reports", label: "Reports" },
  { to: "/candidate/settings", label: "Settings" }
];

const recruiterNav: NavItem[] = [
  { to: "/recruiter/dashboard", label: "Dashboard" },
  { to: "/recruiter/post-job", label: "Post Job" },
  { to: "/recruiter/active-jobs", label: "Active Jobs" },
  { to: "/recruiter/candidates", label: "Candidates" },
  { to: "/recruiter/interview-results", label: "Interview Results" },
  { to: "/recruiter/analytics", label: "Analytics" }
];

const adminNav: NavItem[] = [
  { to: "/admin", label: "User Management" },
  { to: "/admin", label: "Job Management" },
  { to: "/admin", label: "Interview Logs" },
  { to: "/admin", label: "AI Monitoring" },
  { to: "/admin", label: "Reports" }
];

export function WorkspaceLayout({ role }: { role: UserRole }) {
  const nav = role === "candidate" ? candidateNav : role === "recruiter" ? recruiterNav : adminNav;
  const title = role[0].toUpperCase() + role.slice(1);
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto grid max-w-7xl grid-cols-12 gap-4 p-4 md:p-6">
        <aside className="col-span-12 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-soft backdrop-blur md:col-span-3 lg:col-span-2">
          <Link to="/" className="mb-5 block text-lg font-extrabold text-brand-500">ShortlistIQ</Link>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{title} Workspace</p>
          <nav className="space-y-1">
            {nav.map((item) => (
              <NavLink
                key={item.to + item.label}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-xl px-3 py-2 text-sm ${isActive ? "bg-brand-50 text-brand-600" : "text-slate-600 hover:bg-slate-100"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <section className="col-span-12 md:col-span-9 lg:col-span-10">
          <header className="mb-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
            <div>
              <h1 className="text-xl font-bold">Intelligent Recruitment Ecosystem</h1>
              <p className="text-sm text-slate-500">Enterprise AI hiring platform</p>
            </div>
            <Link to="/"><Button variant="outline">Logout</Button></Link>
          </header>
          <Outlet />
        </section>
      </div>
    </div>
  );
}
