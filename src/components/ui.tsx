"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export const spring = { type: "spring" as const, stiffness: 260, damping: 30, mass: 0.8 };
export const softSpring = { type: "spring" as const, stiffness: 112, damping: 22 };

/** Segmented control with a sliding thumb. */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  tone = "night",
  label,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode }[];
  tone?: "night" | "paper";
  label: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={clsx(
        "relative inline-flex rounded-full p-1",
        tone === "night" ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-ink/[0.06] ring-1 ring-ink/10",
        className,
      )}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={clsx(
              "relative z-10 min-h-10 flex-1 rounded-full px-4 text-[0.9rem] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200",
              tone === "night"
                ? active
                  ? "text-night"
                  : "text-star-2 hover:text-star"
                : active
                  ? "text-paper-3"
                  : "text-ink-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-${id}`}
                transition={spring}
                className={clsx(
                  "absolute inset-0 -z-10 rounded-full",
                  tone === "night" ? "bg-star shadow-[0_6px_20px_-6px_rgba(124,195,221,0.5)]" : "bg-ink",
                )}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** Disclosure that animates height. */
export function Disclosure({
  title,
  children,
  tone = "night",
  defaultOpen = false,
  className,
}: {
  title: ReactNode;
  children: ReactNode;
  tone?: "night" | "paper";
  defaultOpen?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={clsx("border-t", tone === "night" ? "hairline-night" : "border-ink/10", className)}>
      <button
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={clsx(
          "group flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-[1.02rem] font-medium tracking-[-0.015em]",
          tone === "night" ? "text-star" : "text-ink",
        )}
      >
        <span>{title}</span>
        <span
          className={clsx(
            "relative grid size-8 shrink-0 place-items-center rounded-full transition-colors",
            tone === "night" ? "bg-white/[0.06] group-hover:bg-white/10" : "bg-ink/[0.06] group-hover:bg-ink/10",
          )}
        >
          <span className="absolute h-[1.5px] w-3 rounded bg-current" />
          <motion.span
            animate={{ rotate: open ? 0 : 90, opacity: open ? 0 : 1 }}
            transition={spring}
            className="absolute h-[1.5px] w-3 rounded bg-current"
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: softSpring, opacity: { duration: 0.26 } }}
            className="overflow-hidden"
          >
            <div className="pb-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Kicker({ children, tone = "night" }: { children: ReactNode; tone?: "night" | "paper" }) {
  return (
    <p className={clsx("t-small mb-4 font-medium", tone === "night" ? "text-sky" : "text-fern")}>{children}</p>
  );
}

export function Cite({ children }: { children: ReactNode }) {
  return <span className="whitespace-nowrap opacity-60">({children})</span>;
}
