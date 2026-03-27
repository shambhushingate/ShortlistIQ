import { Link, NavLink, Outlet } from "react-router-dom";
import { BarChart3, Briefcase, LayoutDashboard, Settings, UserSearch, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useTheme";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/jobs", label: "Jobs", icon: Briefcase },
  { to: "/candidates", label: "Candidates", icon: Users },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings }
];

export function AppLayout() {
  const { dark, setDark } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl gap-6 p-4 md:p-6">
        <aside className="hidden w-64 shrink-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900 md:block">
          <Link to="/" className="mb-6 flex items-center gap-2 text-lg font-extrabold text-brand-500">
            <UserSearch size={20} />
            ShortlistIQ
          </Link>
          <nav className="space-y-2">
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium ${
                    isActive ? "bg-brand-50 text-brand-600 dark:bg-brand-600/20 dark:text-brand-100" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="mb-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <h1 className="text-xl font-bold">Autonomous Hiring Assistant</h1>
            <Button variant="outline" onClick={() => setDark(!dark)}>
              {dark ? "Light Mode" : "Dark Mode"}
            </Button>
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
