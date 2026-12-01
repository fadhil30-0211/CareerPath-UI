import { forwardRef, type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { spring, useReduce } from "@/lib/motion";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-teal-strong text-white hover:bg-teal active:bg-teal-strong shadow-xs",
  secondary:
    "bg-navy text-white hover:bg-navy/90 active:bg-navy shadow-xs",
  outline:
    "border border-border bg-surface text-text hover:bg-neutral-bg hover:border-border-strong",
  ghost:
    "bg-transparent text-text hover:bg-neutral-bg",
  danger:
    "bg-danger text-white hover:bg-danger/90 shadow-xs",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-10 px-4 text-sm font-medium gap-2",
  lg: "h-12 px-6 text-base font-medium gap-2.5",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      icon,
      children,
      className = "",
      ...props
    },
    ref
  ) => {
    const reduce = useReduce();
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        disabled={isDisabled}
        whileTap={reduce || isDisabled ? undefined : { scale: 0.97 }}
        transition={spring.press}
        className={`inline-flex cursor-pointer items-center justify-center rounded-[var(--radius-control)] font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {loading ? (
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        ) : (
          icon
        )}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";