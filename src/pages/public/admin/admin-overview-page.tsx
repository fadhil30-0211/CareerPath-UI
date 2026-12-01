import { Link } from "react-router-dom";
import { Badge, Button, Card, useToast } from "@/components/ui";
import { useCareer } from "@/lib/career-engine";

export function AdminOverviewPage() {
  const { professions, allSkills, weights, recommendations, resetAllData } = useCareer();
  const { toast } = useToast();

  const categoryCounts = professions.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});

  const handleReset = () => {
    resetAllData();
    toast("Dataset dan bobot skoring dikembalikan ke pengaturan awal.", "default");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Badge tone="navy">Panel Kontrol</Badge>
          <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            Ikhtisar Sistem CareerPath
          </h1>
          <p className="mt-1 text-sm text-text/75">
            Pantau kesehatan dataset profesi dan parameter mesin rekomendasi.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" onClick={handleReset}>
            Reset Data Bawaan
          </Button>
          <Link to="/admin/profesi">
            <Button variant="primary" size="sm">
              + Kelola Dataset
            </Button>
          </Link>
        </div>
      </div>

      {/* Kartu Ringkasan */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-xs font-medium text-text/60">Total Profesi Aktif</p>
          <p className="mt-1 text-3xl font-bold text-navy">{professions.length}</p>
          <p className="mt-1 text-xs text-text/65">
            Tersebar di {Object.keys(categoryCounts).length} kategori bidang
          </p>
        </Card>

        <Card>
          <p className="text-xs font-medium text-text/60">Indeks Keterampilan Unik</p>
          <p className="mt-1 text-3xl font-bold text-teal-strong">{allSkills.length}</p>
          <p className="mt-1 text-xs text-text/65">
            Otomatis sinkron dengan formulir asesmen
          </p>
        </Card>

        <Card>
          <p className="text-xs font-medium text-text/60">Rasio Bobot Skoring</p>
          <p className="mt-1 text-2xl font-bold text-navy">
            {weights.skillWeight}% : {weights.interestWeight}%
          </p>
          <p className="mt-1 text-xs text-text/65">
            Keterampilan Inti vs Minat Kerja
          </p>
        </Card>
      </div>

      {/* Distribusi Kategori & Simulasi Pengguna */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-bold text-navy">Sebaran Profesi per Kategori</h2>
          <div className="mt-4 space-y-3">
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const pct = Math.round((count / professions.length) * 100);
              return (
                <div key={cat}>
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-navy">{cat}</span>
                    <span className="text-text/70">
                      {count} profesi ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-bg">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-teal-strong"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-navy">Pratinjau Output Skor Terkini</h2>
            <Link to="/admin/kriteria">
              <Button variant="ghost" size="sm">
                Ubah Bobot →
              </Button>
            </Link>
          </div>
          <p className="mt-1 text-xs text-text/65">
            Simulasi peringkat pada profil sampel aktif saat ini:
          </p>

          <div className="mt-4 space-y-2.5">
            {recommendations.slice(0, 4).map((rec, i) => (
              <div
                key={rec.profession.id}
                className="flex items-center justify-between rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              >
                <span className="font-medium text-navy">
                  #{i + 1} {rec.profession.title}
                </span>
                <Badge tone={rec.totalScore >= weights.minMatchThreshold ? "success" : "neutral"}>
                  {rec.totalScore}%
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}