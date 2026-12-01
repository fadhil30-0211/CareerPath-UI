import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Dialog,
  Input,
  Textarea,
  useToast,
} from "@/components/ui";
import { type Profession } from "@/data/professions";
import { useCareer } from "@/lib/career-engine";

const CATEGORIES: Profession["category"][] = [
  "Engineering",
  "Product & Design",
  "Data & AI",
  "Security & Infra",
];

const DEMANDS: Profession["demandLevel"][] = ["Tinggi", "Sangat Tinggi", "Stabil"];

export function AdminProfessionsPage() {
  const { professions, addProfession, updateProfession, deleteProfession } = useCareer();
  const { toast } = useToast();

  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // State formulir modal
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<Profession["category"]>("Engineering");
  const [demandLevel, setDemandLevel] = useState<Profession["demandLevel"]>("Tinggi");
  const [salaryRange, setSalaryRange] = useState("Rp 8 jt – Rp 18 jt / bulan");
  const [summary, setSummary] = useState("");
  const [skillsText, setSkillsText] = useState("");
  const [interestsText, setInterestsText] = useState("");

  const filtered = professions.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  );

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setCategory("Engineering");
    setDemandLevel("Tinggi");
    setSalaryRange("Rp 8 jt – Rp 18 jt / bulan");
    setSummary("");
    setSkillsText("");
    setInterestsText("");
    setModalOpen(true);
  };

  const openEdit = (prof: Profession) => {
    setEditingId(prof.id);
    setTitle(prof.title);
    setCategory(prof.category);
    setDemandLevel(prof.demandLevel);
    setSalaryRange(prof.salaryRange);
    setSummary(prof.summary);
    setSkillsText(prof.coreSkills.join(", "));
    setInterestsText(prof.interestTags.join(", "));
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      toast("Nama profesi dan ringkasan wajib diisi.", "warning");
      return;
    }

    const coreSkills = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const interestTags = interestsText
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    const existing = professions.find((p) => p.id === editingId);
    const payload: Omit<Profession, "id" | "slug"> = {
      title: title.trim(),
      category,
      demandLevel,
      salaryRange: salaryRange.trim(),
      summary: summary.trim(),
      coreSkills: coreSkills.length > 0 ? coreSkills : ["Problem Solving"],
      interestTags: interestTags.length > 0 ? interestTags : ["teknologi"],
      roadmap: existing?.roadmap ?? [
        {
          phase: "Tahap 1 • Fondasi",
          title: `Dasar-Dasar ${title.trim()}`,
          duration: "4 Minggu",
          topics: coreSkills.slice(0, 3).length > 0 ? coreSkills.slice(0, 3) : ["Konsep Inti"],
        },
        {
          phase: "Tahap 2 • Praktik Proyek",
          title: "Studi Kasus & Implementasi",
          duration: "5 Minggu",
          topics: ["Best Practices", "Pengujian", "Dokumentasi Portofolio"],
        },
      ],
    };

    if (editingId) {
      updateProfession(editingId, payload);
      toast(`Data ${title} diperbarui.`, "success");
    } else {
      addProfession(payload);
      toast(`Profesi ${title} ditambahkan ke dataset.`, "success");
    }
    setModalOpen(false);
  };

  const handleExportCsv = () => {
    const headers = ["id", "title", "category", "demandLevel", "salaryRange", "coreSkills"];
    const rows = professions.map((p) => [
      p.id,
      `"${p.title}"`,
      `"${p.category}"`,
      `"${p.demandLevel}"`,
      `"${p.salaryRange}"`,
      `"${p.coreSkills.join("; ")}"`,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "careerpath_professions_dataset.csv";
    link.click();
    toast("Dataset CSV berhasil diunduh.", "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="teal">Master Data</Badge>
          <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            Dataset Profesi ({professions.length})
          </h1>
          <p className="mt-1 text-sm text-text/75">
            Kelola daftar profesi beserta pemetaan skill inti yang digunakan dalam asesmen.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" onClick={handleExportCsv}>
            Ekspor CSV
          </Button>
          <Button variant="primary" size="sm" onClick={openCreate}>
            + Tambah Profesi
          </Button>
        </div>
      </div>

      <Card>
        <div className="mb-4 max-w-sm">
          <Input
            placeholder="Filter nama profesi atau kategori..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs font-semibold uppercase text-text/60">
                <th className="py-3 pr-4">Profesi</th>
                <th className="py-3 pr-4">Kategori</th>
                <th className="py-3 pr-4">Skill Inti</th>
                <th className="py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((prof) => (
                <tr key={prof.id} className="hover:bg-background/60">
                  <td className="py-3.5 pr-4">
                    <p className="font-semibold text-navy">{prof.title}</p>
                    <p className="text-xs text-text/60">{prof.salaryRange}</p>
                  </td>
                  <td className="py-3.5 pr-4">
                    <Badge tone="neutral">{prof.category}</Badge>
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="flex flex-wrap gap-1">
                      {prof.coreSkills.map((s) => (
                        <span
                          key={s}
                          className="rounded bg-neutral-bg px-2 py-0.5 text-xs text-text/80"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 text-right">
                    <div className="inline-flex gap-1.5">
                      <Button variant="outline" size="sm" onClick={() => openEdit(prof)}>
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-danger hover:bg-danger-bg"
                        onClick={() => {
                          if (professions.length <= 1) {
                            toast("Minimal harus tersisa 1 profesi di dataset.", "warning");
                            return;
                          }
                          deleteProfession(prof.id);
                          toast(`${prof.title} dihapus.`, "default");
                        }}
                      >
                        Hapus
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal Tambah / Edit Profesi */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Data Profesi" : "Tambah Profesi Baru"}
        description="Perubahan akan langsung muncul di Katalog Publik dan Formulir Asesmen."
      >
        <form onSubmit={handleSave} className="space-y-3.5">
          <Input
            label="Nama Profesi"
            placeholder="Contoh: Cloud Solutions Architect"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-text">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Profession["category"])}
                className="mt-1.5 h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-sm text-text focus:border-teal-strong focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-text">Permintaan Pasar</label>
              <select
                value={demandLevel}
                onChange={(e) =>
                  setDemandLevel(e.target.value as Profession["demandLevel"])
                }
                className="mt-1.5 h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-sm text-text focus:border-teal-strong focus:outline-none"
              >
                {DEMANDS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Input
            label="Estimasi Rentang Gaji"
            value={salaryRange}
            onChange={(e) => setSalaryRange(e.target.value)}
          />

          <Textarea
            label="Ringkasan Peran"
            placeholder="Jelaskan tugas utama profesi ini..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            required
          />

          <Input
            label="Skill Inti (pisahkan dengan koma)"
            placeholder="Docker, AWS, Linux, Networking"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
          />

          <Input
            label="Tag Minat (pisahkan dengan koma)"
            placeholder="infrastruktur cloud, otomasi, arsitektur sistem"
            value={interestsText}
            onChange={(e) => setInterestsText(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-3">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button type="submit" variant="primary">
              Simpan Profesi
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}