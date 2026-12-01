import { Badge, Button, Card, useToast } from "@/components/ui";
import { PROFESSIONS } from "@/data/professions";
import { useCareer } from "@/lib/career-engine";

export function RoadmapPage() {
  const {
    targetProfessionId,
    setTargetProfession,
    completedTopics,
    toggleTopic,
    profile,
  } = useCareer();
  const { toast } = useToast();

  const currentProf =
    PROFESSIONS.find((p) => p.id === targetProfessionId) ?? PROFESSIONS[0];

  const totalTopics = currentProf.roadmap.reduce(
    (acc, step) => acc + step.topics.length,
    0
  );
  const doneCount = currentProf.roadmap.reduce(
    (acc, step) =>
      acc +
      step.topics.filter((t) => completedTopics.includes(`${currentProf.id}::${t}`))
        .length,
    0
  );
  const progress = totalTopics > 0 ? Math.round((doneCount / totalTopics) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge tone="teal">Langkah 3 • Eksekusi Belajar</Badge>
          <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            Peta Belajar: {currentProf.title}
          </h1>
          <p className="mt-1 text-sm text-text/75">
            Centang topik yang sudah kamu kuasai. Progresmu tersimpan otomatis.
          </p>
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="target-select" className="block text-xs font-medium text-text/65">
            Ganti Profesi Target
          </label>
          <select
            id="target-select"
            value={currentProf.id}
            onChange={(e) => setTargetProfession(e.target.value)}
            className="mt-1 h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface px-3 text-sm font-medium text-navy focus:border-teal-strong focus:outline-none"
          >
            {PROFESSIONS.map((prof) => (
              <option key={prof.id} value={prof.id}>
                {prof.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bar Progres Keseluruhan */}
      <Card className="bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-navy">
              Kemajuan Belajar ({doneCount} dari {totalTopics} topik selesai)
            </p>
            <p className="text-xs text-text/65">
              Dengan alokasi {profile.weeklyHours} jam/minggu, kamu bisa menyelesaikan jalur ini secara bertahap.
            </p>
          </div>
          <span className="text-xl font-bold text-teal-strong">{progress}%</span>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-neutral-bg">
          <div
            style={{ width: `${progress}%` }}
            className="h-full rounded-full bg-teal-strong transition-all duration-300"
          />
        </div>
      </Card>

      {/* Tahapan Roadmap */}
      <div className="space-y-4">
        {currentProf.roadmap.map((step) => {
          const stepDone = step.topics.filter((t) =>
            completedTopics.includes(`${currentProf.id}::${t}`)
          ).length;
          const isStepComplete = stepDone === step.topics.length;

          return (
            <Card key={step.phase}>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-strong">
                    {step.phase} • Estimasi {step.duration}
                  </span>
                  <h2 className="mt-0.5 text-lg font-bold text-navy">{step.title}</h2>
                </div>
                <Badge tone={isStepComplete ? "success" : "neutral"}>
                  {stepDone}/{step.topics.length} Selesai
                </Badge>
              </div>

              <div className="mt-3 space-y-2">
                {step.topics.map((topic) => {
                  const key = `${currentProf.id}::${topic}`;
                  const checked = completedTopics.includes(key);

                  return (
                    <label
                      key={key}
                      className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors ${
                        checked
                          ? "border-success/30 bg-success-bg/35"
                          : "border-border bg-background hover:border-border-strong"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            toggleTopic(key);
                            if (!checked) {
                              toast(`Selesai: ${topic}`, "success");
                            }
                          }}
                          className="h-4 w-4 accent-teal-strong cursor-pointer"
                        />
                        <span
                          className={`text-sm font-medium ${
                            checked ? "text-text/60 line-through" : "text-navy"
                          }`}
                        >
                          {topic}
                        </span>
                      </div>

                      <span className="text-xs text-text/55">
                        {checked ? "Tuntas" : "Tandai selesai"}
                      </span>
                    </label>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>

      {progress === 100 && (
        <Card className="flex flex-col items-start justify-between gap-4 border-success/40 bg-success-bg/50 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-success">
              Semua tahapan {currentProf.title} telah tuntas!
            </h3>
            <p className="text-xs text-text/75">
              Kamu siap menyusun proyek portofolio utama untuk melamar posisi ini.
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => toast("Sertifikat kesiapan jalur belajar siap diunduh!", "success")}
          >
            Simpan Ringkasan Progres
          </Button>
        </Card>
      )}
    </div>
  );
}