import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { duration, ease, useReduce } from "@/lib/motion";

interface CardProps extends HTMLMotionProps<"div"> {
  interactive?: boolean;
  children: ReactNode;
}

export function Card({
  interactive = false,
  children,
  className = "",
  ...props
}: CardProps) {
  const reduce = useReduce();

  return (
    <motion.div
      whileHover={
        interactive && !reduce
          ? { y: -3, transition: { duration: duration.fast, ease: ease.out } }
          : undefined
      }
      className={`rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-shadow duration-200 ${
        interactive ? "cursor-pointer hover:border-border-strong hover:shadow-md" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type BadgeTone = "teal" | "navy" | "success" | "warning" | "danger" | "neutral";

const badgeStyles: Record<BadgeTone, string> = {
  teal: "bg-teal-bg text-teal-strong",
  navy: "bg-navy/10 text-navy",
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  neutral: "bg-neutral-bg text-text/80",
};

export function Badge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}