import { useId } from "react";
import { motion } from "motion/react";
import { spring, useReduce } from "@/lib/motion";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ items, activeId, onChange, className = "" }: TabsProps) {
  const groupId = useId();
  const reduce = useReduce();

  return (
    <div
      role="tablist"
      className={`flex gap-1 border-b border-border overflow-x-auto ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={`relative flex shrink-0 cursor-pointer items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
              isActive ? "text-teal-strong" : "text-text/65 hover:text-text"
            }`}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" && (
              <span
                className={`rounded-full px-1.5 py-0.2 text-xs ${
                  isActive
                    ? "bg-teal-bg text-teal-strong"
                    : "bg-neutral-bg text-text/70"
                }`}
              >
                {item.count}
              </span>
            )}
            {isActive && (
              <motion.span
                layoutId={`tab-indicator-${groupId}`}
                transition={reduce ? { duration: 0 } : spring.soft}
                className="absolute right-0 bottom-0 left-0 h-0.5 bg-teal-strong"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}