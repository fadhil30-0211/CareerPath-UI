import { useState } from "react";
import { Badge, Button, Card, useToast } from "@/components/ui";
import { useCareer } from "@/lib/career-engine";

export function AdminCriteriaPage() {
  const { weights, updateWeights } = useCareer();
  const [skillWeight, setSkillWeight] = useState(weights.skillWeight);
  const [threshold, setThreshold] = useState(weights.minMatchThreshold);
  const { toast } = useToast();

  const interestWeight = 100 - skillWeight;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateWeights({
      skillWeight,
      interestWeight,
      minMatchThreshold: threshold,
    });
    toast("Parameter bobot skoring berhasil diperbarui!", "success");
  };

  return (
    <form onSubmit={handleSave} className="max-w-2xl space-y-6">
      <div>
        <Badge tone="navy">Konfigurasi Algoritma</Badge>
        <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
          Bobot & Aturan Skoring
        </h1>
        <p className="mt-1 text-sm text-text/75">
          Atur proporsi kontribusi antara penguasaan keterampilan dan kecocokan minat terhadap skor akhir.
        </p>
      </div>

      <Card className="space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="skill-weight" className="text-sm font-bold text-navy">
              Proporsi Bobot Penilaian
            </label>
            <Badge tone="teal">Total 100%</Badge>
          </div>

          <input
            id="skill-weight"
            type="range"
            min={10}
            max={90}
            step={5}
            value={skillWeight}
            onChange={(e) => setSkillWeight(Number(e.target.value))}
            className="mt-4 w-full accent-teal-strong cursor-pointer"
          />

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-border bg-background p-3.5">
              <p className="text-xs text-text/65">Bobot Keterampilan Inti</p>
              <p className="mt-1 text-2xl font-bold text-teal-strong">{skillWeight}%</p>
            </div>
            <div className="rounded-lg border border-border bg-background p-3.5">
              <p className="text-xs text-text/65">Bobot Minat Aktivitas</p>
              <p className="mt-1 text-2xl font-bold text-navy">{interestWeight}%</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-5">
          <div className="flex items-center justify-between">
            <label htmlFor="threshold-range" className="text-sm font-bold text-navy">
              Ambang Batas Rekomendasi Kuat
            </label>
            <span className="text-sm font-bold text-teal-strong">{threshold}%</span>
          </div>
          <p className="mt-1 text-xs text-text/65">
            Profesi dengan skor di atas nilai ini akan ditandai hijau sebagai kecocokan tinggi.
          </p>
          <input
            id="threshold-range"
            type="range"
            min={30}
            max={85}
            step={5}
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="mt-3 w-full accent-navy cursor-pointer"
          />
        </div>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg">
          Simpan Konfigurasi Skoring
        </Button>
      </div>
    </form>
  );
}