import { useReducedMotion } from "motion/react";

/** Durasi dalam detik. Dipakai Motion dan GSAP agar terasa seragam. */
export const duration = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  slow: 0.5,
} as const;

/** Easing konsisten untuk seluruh UI. */
export const ease = {
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  inOut: [0.65, 0, 0.35, 1] as [number, number, number, number],
} as const;

/** Spring untuk interaksi kecil (tombol, toggle). */
export const spring = {
  press: { type: "spring", stiffness: 520, damping: 32, mass: 0.6 },
  soft: { type: "spring", stiffness: 260, damping: 28 },
} as const;

/** Varian muncul bertahap, dipakai di daftar dan kartu. */
export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: duration.base, ease: ease.out } },
};

export const stagger = (gap = 0.05) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
});

/** Cek di luar React (mis. di GSAP). */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Hook: true bila pengguna meminta gerak dikurangi. */
export const useReduce = () => useReducedMotion() ?? false;