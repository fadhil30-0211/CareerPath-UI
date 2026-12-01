import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Badge, Button } from "@/components/ui";
import { useAuth } from "@/lib/auth";

const adminNav = [
  { to: "/admin", label: "Ikhtisar Sistem" },
  { to: "/admin/profesi", label: "Dataset Profesi" },
  { to: "/admin/kriteria", label: "Bobot & Aturan" },
];

export function AdminLayout() {
  const { setRole } = useAuth();
  const navigate = useNavigate();

  const exitAdmin = () => {
    setRole("guest");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-text md:flex-row">
      {/* Sidebar Desktop */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-navy p-5 text-white md:flex">
        <div>
          <Link to="/admin" className="flex items-center gap-2.5 pb-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal font-bold text-white">
              CP
            </span>
            <div>
              <p className="text-base font-bold leading-none">CareerPath</p>
              <span className="text-xs text-white/60">Panel Administrator</span>
            </div>
          </Link>

          <nav aria-label="Menu admin" className="flex flex-col gap-1">
            {adminNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/admin"}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-teal-strong text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="border-t border-white/15 pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={exitAdmin}
            className="w-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            Kembali ke Publik
          </Button>
        </div>
      </aside>

      {/* Header Mobile Admin */}
      <header className="flex items-center justify-between border-b border-border bg-navy px-4 py-3 text-white md:hidden">
        <div className="flex items-center gap-2">
          <span className="font-bold">CareerPath</span>
          <Badge tone="teal">Admin</Badge>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={exitAdmin}
          className="border-white/25 bg-transparent text-white hover:bg-white/10"
        >
          Keluar
        </Button>
      </header>

      {/* Sub-nav Mobile Admin */}
      <nav className="flex gap-1 overflow-x-auto border-b border-border bg-surface px-4 py-2 md:hidden">
        {adminNav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/admin"}
            className={({ isActive }) =>
              `shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium ${
                isActive ? "bg-teal-bg text-teal-strong" : "text-text/70"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <main className="flex-1 p-4 sm:p-8">
        <div className="mx-auto max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}