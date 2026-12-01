import { useNavigate } from "react-router-dom";
import { Badge, Button, Card } from "@/components/ui";
import { useAuth } from "@/lib/auth";

export function AboutPage() {
  const { setRole } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Badge tone="teal">Metodologi</Badge>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy">
        Bagaimana CareerPath Menghitung Rekomendasi?
      </h1>
      <p className="mt-3 text-base text-text/75">
        Setiap rekomendasi dihitung berdasarkan kombinasi bobot minat kerja dan penguasaan keterampilan saat ini, bukan tebakan acak.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Card>
          <p className="text-sm font-bold text-teal-strong">60% • Kesesuaian Keterampilan</p>
          <h2 className="mt-1 text-lg font-semibold text-navy">Irisan Skill Inti</h2>
          <p className="mt-2 text-sm text-text/75">
            Sistem membandingkan daftar keahlian yang sudah kamu kuasai dengan kebutuhan utama masing-masing profesi di dataset.
          </p>
        </Card>

        <Card>
          <p className="text-sm font-bold text-blue">40% • Kecocokan Minat</p>
          <h2 className="mt-1 text-lg font-semibold text-navy">Preferensi Aktivitas</h2>
          <p className="mt-2 text-sm text-text/75">
            Preferensimu terhadap jenis pekerjaan (visual, logika sistem, analisis data, atau keamanan) memberi bobot tambahan pada peran yang relevan.
          </p>
        </Card>
      </div>

      <Card className="mt-6 flex flex-col items-start justify-between gap-4 bg-teal-bg/40 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-bold text-navy">Siap melihat peringkat profesimu?</h3>
          <p className="text-sm text-text/75">Proses pengisian asesmen hanya memakan waktu sekitar 1 menit.</p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setRole("user");
            navigate("/app/asesmen");
          }}
        >
          Mulai Sekarang
        </Button>
      </Card>
    </div>
  );
}