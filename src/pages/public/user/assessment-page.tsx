import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Badge, Button, Card, useToast } from "@/components/ui";
import { useCareer, type AssessmentProfile } from "@/lib/career-engine";
import { spring, useReduce } from "@/lib/motion";

const LEVELS: AssessmentProfile["experienceLevel"][] = ["Pemula", "Menengah", "Mahir"];

export function AssessmentPage() {
  const { profile, saveAssessment, allSkills, allInterests, weights } = useCareer();
  const [form, setForm] = useState<AssessmentProfile>(profile);
  const { toast } = useToast();
  const navigate = useNavigate();
  const reduce = useReduce();

  const toggleSkill = (skill: string) => {
    setForm((prev) => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter((s) => s !== skill)
        : [...prev.selectedSkills, skill],
    }));
  };

  const toggleInterest = (tag: string) => {
    setForm((prev) => ({
      ...prev,
      selectedInterests: prev.selectedInterests.includes(tag)
        ? prev.selectedInterests.filter((t) => t !== tag)
        : [...prev.selectedInterests, tag],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.selectedSkills.length === 0 && form.selectedInterests.length === 0) {
      toast("Pilih minimal 1 keterampilan atau minat terlebih dahulu.", "warning");
      return;
    }
    saveAssessment(form);
    toast("Profil berhasil diperbarui! Menghitung kecocokan...", "success");
    navigate("/app/rekomendasi");
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-6">
      <div>
        <Badge tone="teal">Langkah 1 • Profil Diri</Badge>
        <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
          Asesmen Minat & Keterampilan
        </h1>
        <p className="mt-1 text-sm text-text/75">
          Pilih keterampilan yang sudah pernah kamu pelajari dan jenis aktivitas yang paling kamu nikmati.
        </p>
      </div>

      {/* Bagian 1: Keterampilan */}
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-navy">
            1. Keterampilan yang Sudah Dikuasai
          </h2>
          <Badge tone="navy">{form.selectedSkills.length} dipilih</Badge>
        </div>
        <p className="mt-1 text-xs text-text/65">
          Klik untuk memilih atau membatalkan pilihan skill (bobot {weights.skillWeight}% dari skor akhir).
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {allSkills.map((skill) => {
            const active = form.selectedSkills.includes(skill);
            return (
              <motion.button
                key={skill}
                type="button"
                whileTap={reduce ? undefined : { scale: 0.96 }}
                transition={spring.press}
                onClick={() => toggleSkill(skill)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-teal-strong bg-teal-strong text-white"
                    : "border-border bg-background text-text/80 hover:border-border-strong"
                }`}
              >
                {active ? `✓ ${skill}` : skill}
              </motion.button>
            );
          })}
        </div>
      </Card>

      {/* Bagian 2: Minat */}
      <Card>
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-navy">
            2. Minat & Aktivitas yang Disukai
          </h2>
          <Badge tone="teal">{form.selectedInterests.length} dipilih</Badge>
        </div>
        <p className="mt-1 text-xs text-text/65">
          Pilih fokus pekerjaan yang paling menarik buatmu (bobot {weights.interestWeight}% dari skor akhir).
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {allInterests.map((tag) => {
            const active = form.selectedInterests.includes(tag);
            return (
              <motion.button
                key={tag}
                type="button"
                whileTap={reduce ? undefined : { scale: 0.96 }}
                transition={spring.press}
                onClick={() => toggleInterest(tag)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-border bg-background text-text/80 hover:border-border-strong"
                }`}
              >
                {active ? `✓ ${tag}` : tag}
              </motion.button>
            );
          })}
        </div>
      </Card>

      {/* Bagian 3: Tingkat & Waktu */}
      <Card className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="text-sm font-bold text-navy">3. Tingkat Pengalaman</label>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, experienceLevel: lvl }))}
                className={`cursor-pointer rounded-lg border py-2 text-xs font-semibold transition-colors ${
                  form.experienceLevel === lvl
                    ? "border-teal-strong bg-teal-bg text-teal-strong"
                    : "border-border bg-background text-text/75 hover:bg-neutral-bg"
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="weekly-hours" className="text-sm font-bold text-navy">
              4. Komitmen Belajar
            </label>
            <span className="text-sm font-bold text-teal-strong">
              {form.weeklyHours} jam / minggu
            </span>
          </div>
          <input
            id="weekly-hours"
            type="range"
            min={2}
            max={25}
            value={form.weeklyHours}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, weeklyHours: Number(e.target.value) }))
            }
            className="mt-4 w-full accent-teal-strong cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[11px] text-text/55">
            <span>2 jam (Santai)</span>
            <span>12 jam (Rutin)</span>
            <span>25 jam (Intensif)</span>
          </div>
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={() => navigate("/app")}>
          Batal
        </Button>
        <Button type="submit" variant="primary" size="lg">
          Hitung Hasil Rekomendasi
        </Button>
      </div>
    </form>
  );
}