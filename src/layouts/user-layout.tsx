import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Badge, Button } from "@/components/ui";
import { useAuth } from "@/lib/auth";

const userNav = [
  { to: "/app", label: "Ringkasan", short: "Beranda" },
  { to: "/app/asesmen", label: "Asesmen Profil", short: "Asesmen" },
  { to: "/app/rekomendasi", label: "Hasil Kecocokan", short: "Hasil" },
  { to: "/app/roadmap", label: "Peta Belajar", short: "Roadmap" },
];

export function UserLayout() {
  const { userName, setRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    setRole("guest");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen flex-col bg-background pb-16 text-text md:pb-0">
      <header className="sticky top-0 z-40 border-b border-border bg-surface">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link to="/app" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-strong font-bold text-white">
                CP
              </span>
              <span className="font-bold text-navy">CareerPath</span>
            </Link>

            <nav aria-label="Menu pengguna" className="hidden items-center gap-1 md:flex">
              {userNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/app"}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-teal-bg text-teal-strong"
                        : "text-text/70 hover:bg-neutral-bg hover:text-text"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Badge tone="navy" className="hidden sm:inline-flex">
              {userName}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      {/* Navigasi Bawah khusus Mobile */}
      <nav
        aria-label="Navigasi bawah mobile"
        className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-4 border-t border-border bg-surface py-1.5 md:hidden"
      >
        {userNav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/app"}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1 text-xs font-medium ${
                isActive ? "text-teal-strong" : "text-text/60"
              }`
            }
          >
            <span>{item.short}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}