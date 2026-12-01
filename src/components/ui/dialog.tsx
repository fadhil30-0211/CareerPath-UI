import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { duration, ease, useReduce } from "@/lib/motion";
import { useLenis } from "@/lib/smooth-scroll";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: DialogProps) {
  const lenis = useLenis();
  const reduce = useReduce();

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, lenis, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.fast }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/40 backdrop-blur-[2px]"
          />

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: duration.fast, ease: ease.out }}
            className="relative z-10 w-full max-w-lg rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="dialog-title" className="text-lg font-semibold text-navy">
                  {title}
                </h2>
                {description && (
                  <p className="mt-1 text-sm text-text/70">{description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                className="cursor-pointer rounded-md p-1 text-text/60 hover:bg-neutral-bg hover:text-text"
              >
                ✕
              </button>
            </div>

            <div className="mt-4">{children}</div>

            {footer && (
              <div className="mt-6 flex justify-end gap-2.5 border-t border-border pt-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}