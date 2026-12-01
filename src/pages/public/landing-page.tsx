import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Badge, Button, Card } from "@/components/ui";
import { PROFESSIONS } from "@/data/professions";
import { useAuth } from "@/lib/auth";
import { duration, ease, prefersReducedMotion, useReduce } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Petakan Minat & Kemampuan",
    desc: "Jawab asesmen singkat tentang aktivitas yang kamu sukai, latar belakang keahlian, dan target belajarmu.",
  },
  {
    number: "02",
    title: "Lihat Skor Kecocokan Profesi",
    desc: "Sistem menghitung tingkat kesesuaian profilmu dengan berbagai peran industri teknologi secara transparan.",
  },
  {
    number: "03",
    title: "Ikuti Peta Belajar Terstruktur",
    desc: "Dapatkan urutan materi bertahap dari fondasi hingga siap portofolio tanpa bingung mulai dari mana.",
  },
];

export function LandingPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const reduce = useReduce();
  const { setRole } = useAuth();
  const navigate = useNavigate();

  const startAssessment = () => {
    setRole("user");
    navigate("/app/asesmen");
  };

  useEffect(() => {
    if (prefersReducedMotion() || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-step-card", {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-steps-grid",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".gsap-prof-card", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-prof-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* Hero Section */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: ease.out }}
            >
              <Badge tone="teal">Panduan Karier & Peta Belajar Teknologi</Badge>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.slow, delay: 0.06, ease: ease.out }}
              className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-5xl sm:leading-[1.15]"
            >
              Temukan profesi yang cocok dengan profilmu, lalu pelajari langkah demi langkah.
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.slow, delay: 0.12, ease: ease.out }}
              className="mt-5 max-w-xl text-base text-text/75 sm:text-lg"
            >
              CareerPath membantu mahasiswa dan talenta digital mengenali kecocokan peran industri serta menyusun urutan keterampilan yang perlu dikuasai.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.slow, delay: 0.18, ease: ease.out }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button size="lg" variant="primary" onClick={startAssessment}>
                Mulai Asesmen Profil
              </Button>
              <Link to="/profesi">
                <Button size="lg" variant="outline">
                  Lihat Katalog Profesi
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Kartu Pratinjau Kecocokan */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: duration.slow, delay: 0.15, ease: ease.out }}
            className="md:col-span-5"
          >
            <Card className="border-border-strong/40 bg-background p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-xs font-medium text-text/60">Simulasi Hasil Rekomendasi</p>
                  <p className="mt-0.5 text-base font-bold text-navy">Profil Mahasiswa TI</p>
                </div>
                <Badge tone="success">92% Cocok</Badge>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-lg border border-border bg-surface p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-navy">Full Stack Web Developer</span>
                    <span className="text-sm font-bold text-teal-strong">92%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-neutral-bg">
                    <div className="h-full w-[92%] rounded-full bg-teal-strong" />
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-surface p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-navy">UI/UX Product Designer</span>
                    <span className="text-sm font-bold text-blue">78%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-neutral-bg">
                    <div className="h-full w-[78%] rounded-full bg-blue" />
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-lg bg-teal-bg/70 px-3.5 py-2.5 text-xs text-teal-strong">
                Fokus belajar berikutnya: <strong>Arsitektur REST API & SQL</strong>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Bagian Cara Kerja (GSAP ScrollTrigger) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <Badge tone="navy">Alur Kerja</Badge>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Tiga langkah dari bingung memilih arah menjadi rencana belajar nyata
          </h2>
        </div>

        <div className="gsap-steps-grid mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.number} className="gsap-step-card flex flex-col justify-between">
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal-bg text-sm font-bold text-teal-strong">
                  {step.number}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text/75">{step.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Pratinjau Profesi Populer */}
      <section className="border-t border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge tone="teal">Katalog Profesi</Badge>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                Eksplorasi peran di industri digital
              </h2>
            </div>
            <Link to="/profesi">
              <Button variant="outline" size="sm">
                Semua Profesi ({PROFESSIONS.length})
              </Button>
            </Link>
          </div>

          <div className="gsap-prof-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROFESSIONS.slice(0, 3).map((prof) => (
              <Card key={prof.id} interactive className="gsap-prof-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="neutral">{prof.category}</Badge>
                    <Badge tone="success">{prof.demandLevel}</Badge>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-navy">{prof.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-text/75">{prof.summary}</p>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {prof.coreSkills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-background px-2 py-1 text-xs font-medium text-text/80"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}