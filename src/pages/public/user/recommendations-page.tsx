import { Link, useNavigate } from "react-router-dom";
import { Badge, Button, Card, useToast } from "@/components/ui";
import { useCareer } from "@/lib/career-engine";

export function RecommendationsPage() {
  const { recommendations, targetProfessionId, setTargetProfession } = useCareer();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSelectRoadmap = (id: string, title: string) => {
    setTargetProfession(id);
    toast(`Target belajar diatur ke ${title}`, "success");
    navigate("/app/roadmap");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="teal">Langkah 2 • Analisis Kecocokan</Badge>
          <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            Hasil Rekomendasi Profesi
          </h1>
          <p className="mt-1 text-sm text-text/75">
            Urutan profesi dari yang paling selaras dengan keterampilan dan minatmu saat ini.
          </p>
        </div>

        <Link to="/app/asesmen">
          <Button variant="outline" size="sm">
            Ubah Jawaban Asesmen
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {recommendations.map((item, index) => {
          const isTarget = item.profession.id === targetProfessionId;
          return (
            <Card
              key={item.profession.id}
              className={isTarget ? "border-teal-strong ring-1 ring-teal-strong/30" : ""}
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                <div className="space-y-2 lg:max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-navy px-2 py-0.5 text-xs font-bold text-white">
                      Peringkat #{index + 1}
                    </span>
                    <Badge tone="neutral">{item.profession.category}</Badge>
                    {isTarget && <Badge tone="teal">Target Aktif</Badge>}
                  </div>

                  <h2 className="text-xl font-bold text-navy">{item.profession.title}</h2>
                  <p className="text-sm text-text/75">{item.profession.summary}</p>

                  {/* Breakdown Skill */}
                  <div className="grid gap-3 pt-2 sm:grid-cols-2">
                    <div className="rounded-lg bg-success-bg/50 p-3">
                      <p className="text-xs font-semibold text-success">
                        Sudah Kamu Kuasai ({item.matchedSkills.length})
                      </p>
                      <p className="mt-1 text-xs text-text/80">
                        {item.matchedSkills.length > 0
                          ? item.matchedSkills.join(", ")
                          : "Belum ada irisan skill inti"}
                      </p>
                    </div>

                    <div className="rounded-lg bg-warning-bg/50 p-3">
                      <p className="text-xs font-semibold text-warning">
                        Perlu Dipelajari ({item.missingSkills.length})
                      </p>
                      <p className="mt-1 text-xs text-text/80">
                        {item.missingSkills.length > 0
                          ? item.missingSkills.join(", ")
                          : "Semua skill inti sudah terpenuhi!"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skor & Aksi */}
                <div className="flex shrink-0 flex-col justify-between gap-4 border-t border-border pt-4 lg:w-56 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-medium text-text/65">Skor Total</span>
                      <span className="text-2xl font-bold text-teal-strong">
                        {item.totalScore}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-bg">
                      <div
                        style={{ width: `${item.totalScore}%` }}
                        className="h-full rounded-full bg-teal-strong"
                      />
                    </div>
                    <p className="mt-2 text-[11px] text-text/60">
                      Skill: {item.skillScore}% • Minat: {item.interestScore}%
                    </p>
                  </div>

                  <Button
                    variant={isTarget ? "secondary" : "primary"}
                    size="sm"
                    onClick={() =>
                      handleSelectRoadmap(item.profession.id, item.profession.title)
                    }
                  >
                    {isTarget ? "Buka Peta Belajar" : "Jadikan Target Belajar"}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}