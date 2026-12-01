import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Button, Card, Dialog, Input, Tabs } from "@/components/ui";
import { PROFESSIONS, type Profession } from "@/data/professions";
import { useAuth } from "@/lib/auth";

const categoryTabs = [
  { id: "ALL", label: "Semua Kategori" },
  { id: "Engineering", label: "Engineering" },
  { id: "Product & Design", label: "Product & Design" },
  { id: "Data & AI", label: "Data & AI" },
  { id: "Security & Infra", label: "Security & Infra" },
];

export function ProfessionsPage() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Profession | null>(null);
  const { setRole } = useAuth();
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return PROFESSIONS.filter((item) => {
      const matchCat = activeCategory === "ALL" || item.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.coreSkills.some((s) => s.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [activeCategory, search]);

  const handleTestMatch = () => {
    setSelected(null);
    setRole("user");
    navigate("/app/asesmen");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-navy">
          Katalog Profesi Teknologi
        </h1>
        <p className="mt-2 text-sm text-text/75 sm:text-base">
          Pelajari tanggung jawab, keterampilan inti, dan tahapan belajar untuk setiap jalur karier.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <Tabs
          items={categoryTabs}
          activeId={activeCategory}
          onChange={setActiveCategory}
          className="flex-1"
        />
        <div className="w-full sm:w-64">
          <Input
            placeholder="Cari profesi atau skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Cari profesi atau skill"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="mt-8 py-12 text-center">
          <p className="font-medium text-navy">Tidak ada profesi yang cocok dengan pencarianmu.</p>
          <p className="mt-1 text-sm text-text/65">Coba kata kunci lain atau pilih tab Semua Kategori.</p>
        </Card>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prof) => (
            <Card
              key={prof.id}
              interactive
              onClick={() => setSelected(prof)}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="navy">{prof.category}</Badge>
                  <Badge tone="teal">{prof.demandLevel}</Badge>
                </div>
                <h2 className="mt-3 text-lg font-bold text-navy">{prof.title}</h2>
                <p className="mt-2 text-sm text-text/75">{prof.summary}</p>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <p className="text-xs font-medium text-text/60">Estimasi Kompensasi</p>
                <p className="mt-0.5 text-sm font-semibold text-navy">{prof.salaryRange}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {prof.coreSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-neutral-bg px-2 py-0.5 text-xs text-text/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal Detail Profesi & Roadmap */}
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        description={selected ? `${selected.category} • ${selected.salaryRange}` : ""}
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Tutup
            </Button>
            <Button variant="primary" onClick={handleTestMatch}>
              Ukur Kecocokan Saya
            </Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4">
            <p className="text-sm text-text/80">{selected.summary}</p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-text/60">
                Peta Belajar Rekomendasi
              </p>
              <div className="mt-2.5 space-y-2.5">
                {selected.roadmap.map((step) => (
                  <div
                    key={step.phase}
                    className="rounded-lg border border-border bg-background p-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-teal-strong">{step.phase}</span>
                      <span className="text-text/60">{step.duration}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-navy">{step.title}</p>
                    <p className="mt-1 text-xs text-text/70">{step.topics.join(" • ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}