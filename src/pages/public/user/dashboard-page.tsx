import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Badge, Button, Card } from "@/components/ui";
import { useAuth } from "@/lib/auth";
import { useCareer } from "@/lib/career-engine";
import { duration, ease, useReduce } from "@/lib/motion";

export function DashboardPage() {
  const { userName } = useAuth();
  const {
    professions,
    profile,
    recommendations,
    targetProfessionId,
    completedTopics,
  } = useCareer();
  const reduce = useReduce();

  const topMatch = recommendations[0];
  const targetProf =
    professions.find((p) => p.id === targetProfessionId) ?? topMatch.profession;

  const totalTargetTopics = targetProf.roadmap.reduce(
    (sum, step) => sum + step.topics.length,
    0
  );
  const doneTargetTopics = targetProf.roadmap.reduce(
    (sum, step) =>
      sum +
      step.topics.filter((t) => completedTopics.includes(`${targetProf.id}::${t}`))
        .length,
    0
  );
  const roadmapPercent =
    totalTargetTopics > 0 ? Math.round((doneTargetTopics / totalTargetTopics) * 100) : 0;

  return (
    <div className="space-y-6">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: duration.base, ease: ease.out }}
        className="flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-surface p-6 sm:flex-row sm:items-center"
      >
        <div>
          <Badge tone="teal">Ruang Belajar Aktif</Badge>
          <h1 className="mt-2 text-2xl font-bold text-navy">Halo, {userName}</h1>
          <p className="mt-1 text-sm text-text/75">
            Level saat ini: <strong>{profile.experienceLevel}</strong> • Target belajar{" "}
            <strong>{profile.weeklyHours} jam/minggu</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link to="/app/asesmen">
            <Button variant="outline" size="sm">
              Perbarui Asesmen
            </Button>
          </Link>
          <Link to="/app/roadmap">
            <Button variant="primary" size="sm">
              Lanjut Belajar
            </Button>
          </Link>
        </div>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-xs font-medium text-text/60">Rekomendasi Tertinggi</p>
          <p className="mt-1.5 text-lg font-bold text-navy">{topMatch.profession.title}</p>
          <div className="mt-2 flex items-center gap-2">
            <Badge tone="success">{topMatch.totalScore}% Cocok</Badge>
            <span className="text-xs text-text/65">
              {topMatch.matchedSkills.length}/{topMatch.profession.coreSkills.length} skill inti
            </span>
          </div>
        </Card>

        <Card>
          <p className="text-xs font-medium text-text/60">Fokus Peta Belajar</p>
          <p className="mt-1.5 text-lg font-bold text-navy">{targetProf.title}</p>
          <div className="mt-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text/70">
                {doneTargetTopics} dari {totalTargetTopics} materi selesai
              </span>
              <span className="font-bold text-teal-strong">{roadmapPercent}%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-bg">
              <div
                style={{ width: `${roadmapPercent}%` }}
                className="h-full rounded-full bg-teal-strong transition-all duration-300"
              />
            </div>
          </div>
        </Card>

        <Card>
          <p className="text-xs font-medium text-text/60">Profil Terpetakan</p>
          <p className="mt-1.5 text-lg font-bold text-navy">
            {profile.selectedSkills.length} Skill & {profile.selectedInterests.length} Minat
          </p>
          <p className="mt-2 text-xs text-text/65">Tersimpan otomatis di perangkat ini</p>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2 className="text-base font-bold text-navy">Peringkat Kecocokan Teratas</h2>
            <p className="text-xs text-text/65">
              Berdasarkan pembobotan keterampilan inti dan minat kerja
            </p>
          </div>
          <Link to="/app/rekomendasi">
            <Button variant="ghost" size="sm">
              Lihat Semua →
            </Button>
          </Link>
        </div>

        <div className="mt-4 divide-y divide-border">
          {recommendations.slice(0, 3).map((item, idx) => (
            <div
              key={item.profession.id}
              className="flex flex-col justify-between gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-neutral-bg text-xs font-bold text-navy">
                  #{idx + 1}
                </span>
                <div>
                  <p className="font-semibold text-navy">{item.profession.title}</p>
                  <p className="text-xs text-text/65">
                    {item.profession.category} • {item.profession.salaryRange}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge tone={item.totalScore >= 70 ? "success" : "teal"}>
                  Skor {item.totalScore}%
                </Badge>
                <Link to="/app/rekomendasi">
                  <Button variant="outline" size="sm">
                    Rincian
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}