import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { AnimatePresence, motion } from "motion/react";
import { duration, ease } from "@/lib/motion";

interface BaseFieldProps {
  label?: string;
  hint?: string;
  error?: string;
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & BaseFieldProps;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, id, className = "", ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-text">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          className={`h-10 w-full rounded-[var(--radius-control)] border bg-surface px-3.5 text-sm text-text placeholder:text-text/45 transition-colors duration-150 focus:border-teal-strong focus:outline-none ${
            error
              ? "border-danger focus:border-danger"
              : "border-border hover:border-border-strong"
          } ${className}`}
          {...props}
        />
        <AnimatePresence mode="wait">
          {error ? (
            <motion.p
              key="error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: duration.fast, ease: ease.out }}
              className="text-xs font-medium text-danger"
            >
              {error}
            </motion.p>
          ) : hint ? (
            <p key="hint" className="text-xs text-text/60">
              {hint}
            </p>
          ) : null}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = "Input";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & BaseFieldProps;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, error, id, className = "", ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-text">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          className={`min-h-24 w-full rounded-[var(--radius-control)] border bg-surface p-3.5 text-sm text-text placeholder:text-text/45 transition-colors duration-150 focus:border-teal-strong focus:outline-none ${
            error
              ? "border-danger focus:border-danger"
              : "border-border hover:border-border-strong"
          } ${className}`}
          {...props}
        />
        {error ? (
          <p className="text-xs font-medium text-danger">{error}</p>
        ) : hint ? (
          <p className="text-xs text-text/60">{hint}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";