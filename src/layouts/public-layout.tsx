import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Button, Badge } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { duration, ease } from "@/lib/motion";

const publicLinks = [
  { to: "/", label: "Beranda" },
  { to: "/profesi", label: "Eksplorasi Profesi" },
  { to: "/tentang", label: "Cara Kerja" },
];

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setRole } = useAuth();
  const navigate = useNavigate();

  const enterAs = (targetRole: "user" | "admin", path: string) => {
    setRole(targetRole);
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-text">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-strong font-bold text-white">
              CP
            </span>
            <span className="text-lg font-bold tracking-tight text-navy">
              CareerPath
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex">
            {publicLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-teal-strong"
                      : "text-text/70 hover:text-text"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => enterAs("admin", "/admin")}
            >
              Demo Admin
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => enterAs("user", "/app")}
            >
              Mulai Tes Minat
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Buka menu navigasi"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border text-navy md:hidden"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: duration.fast, ease: ease.out }}
              className="overflow-hidden border-t border-border bg-surface px-4 md:hidden"
            >
              <div className="flex flex-col gap-2 py-4">
                {publicLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2 text-sm font-medium ${
                        isActive
                          ? "bg-teal-bg text-teal-strong"
                          : "text-text/80 hover:bg-neutral-bg"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => enterAs("user", "/app")}
                  >
                    Mulai Tes Minat
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => enterAs("admin", "/admin")}
                  >
                    Masuk Mode Admin
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-surface py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-text/65 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-navy">CareerPath</span>
            <Badge tone="teal">v0.1</Badge>
          </div>
          <p>Sistem Rekomendasi Profesi & Peta Belajar Terstruktur.</p>
        </div>
      </footer>
    </div>
  );
}