"use client";

import clsx from "clsx";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useEffect, useState } from "react";
import { sections, site } from "@/data/site";
import { QuizLink } from "./QuizLink";
import { scrollToId } from "./SmoothScroll";
import { spring } from "./ui";

const desktopLinks = [
  { id: "membaca", label: "Langit" },
  { id: "data", label: "Data" },
  { id: "potensi", label: "Potensi" },
  { id: "kelayakan", label: "Kelayakan" },
  { id: "mitigasi", label: "Menjaga langit" },
];

const DOT = 56;
const dockSpring = { type: "spring" as const, stiffness: 170, damping: 26, mass: 1 };

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="15" fill="currentColor" opacity=".12" />
      <path d="M16 5.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5-.6-5.6-4.9-9.9-10.5-10.5C11.1 15.4 15.4 11.1 16 5.5Z" fill="currentColor" />
    </svg>
  );
}

function useSectionState() {
  const [active, setActive] = useState<string>("awal");
  const [theme, setTheme] = useState<"paper" | "night">("paper");
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
      const probe = window.innerHeight * 0.42;
      let current = els[0];
      for (const el of els) if (el.getBoundingClientRect().top <= probe) current = el;
      if (current) {
        setActive(current.dataset.section!);
        const themeProbe = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]")).reverse().find((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= 40 && r.bottom > 40;
        });
        setTheme((themeProbe?.dataset.theme as "paper" | "night") ?? "paper");
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return { active, theme, progress, scrolled };
}

export function Nav() {
  const { active, theme, progress, scrolled } = useSectionState();
  const [open, setOpen] = useState(false);
  const night = theme === "night";
  const activeLabel = sections.find((s) => s.id === active)?.label ?? "";
  const collapsed = active !== "awal" && !open;
  const dragControls = useDragControls();
  const [vw, setVw] = useState(390);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Expanded dock: centred, max 420px inside the 16px gutters. Collapsed: a 56px circle at the left.
  const dockW = Math.min(420, vw - 32);
  const dockX = (vw - 32 - dockW) / 2;

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", night ? "#0a1a22" : "#e8ece3");
  }, [night]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  const R = 15;
  const C = 2 * Math.PI * R;

  return (
    <>
      {/* Desktop */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring, delay: 1.15 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden justify-center px-6 pt-4 md:flex"
      >
        <nav
          aria-label="Navigasi utama"
          className={clsx(
            "pointer-events-auto flex items-center gap-1 rounded-full p-1.5 pl-4 transition-[background-color,box-shadow,color] duration-500",
            night
              ? "bg-night-2/70 text-star shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_40px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
              : "bg-paper-3/75 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_10px_40px_-14px_rgba(28,42,34,0.25)] ring-1 ring-ink/10",
            "backdrop-blur-xl backdrop-saturate-150",
          )}
        >
          <button onClick={() => go("awal")} className="mr-3 flex items-center gap-2 text-[0.95rem] font-medium tracking-[-0.02em]">
            <Mark className={clsx("size-6", night ? "text-sky" : "text-fern")} />
            {site.title}
          </button>
          {desktopLinks.map((l) => {
            const on = active === l.id;
            return (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={clsx(
                  "relative rounded-full px-3.5 py-2 text-[0.88rem] font-medium tracking-[-0.01em] transition-colors",
                  on ? (night ? "text-night" : "text-paper-3") : night ? "text-star-2 hover:text-star" : "text-ink-muted hover:text-ink",
                )}
              >
                {on && (
                  <motion.span layoutId="nav-pill" transition={spring} className={clsx("absolute inset-0 -z-10 rounded-full", night ? "bg-star" : "bg-ink")} />
                )}
                {l.label}
              </button>
            );
          })}
        </nav>
      </motion.header>

      {/* Mobile top brand */}
      <div
        className={clsx(
          "pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 pt-[max(12px,env(safe-area-inset-top))] transition-opacity duration-500 md:hidden",
          scrolled ? "opacity-0" : "opacity-100",
        )}
      >
        <span className="flex items-center gap-2 text-[0.9rem] font-medium tracking-[-0.02em] text-ink">
          <Mark className="size-6 text-fern" />
          {site.group}
        </span>
      </div>

      {/* Mobile dock: full bar on the hero, collapses to a circle on the left afterwards */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ ...spring, delay: 1.5 }}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex px-4 pb-[max(14px,env(safe-area-inset-bottom))] md:hidden"
      >
        <motion.button
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`Daftar isi. Bagian saat ini: ${activeLabel}`}
          initial={false}
          animate={{ width: collapsed ? DOT : dockW, x: collapsed ? 0 : dockX }}
          transition={dockSpring}
          className={clsx(
            "pointer-events-auto flex h-14 shrink-0 items-center gap-3 overflow-hidden rounded-full pr-2 pl-2 text-left transition-[background-color,color,box-shadow] duration-700",
            "backdrop-blur-xl backdrop-saturate-150",
            night
              ? "bg-night-2/75 text-star shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_40px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/10"
              : "bg-paper-3/80 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_16px_40px_-16px_rgba(28,42,34,0.35)] ring-1 ring-ink/10",
          )}
        >
          <span className="relative grid size-10 shrink-0 place-items-center">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              <circle cx="18" cy="18" r={R} fill="none" strokeWidth="2.5" className={night ? "stroke-white/10" : "stroke-ink/10"} />
              <circle
                cx="18"
                cy="18"
                r={R}
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - progress)}
                className={night ? "stroke-sky" : "stroke-fern"}
              />
            </svg>
            <Mark className={clsx("size-4", night ? "text-sky" : "text-fern")} />
          </span>
          <motion.span
            aria-hidden={collapsed}
            initial={false}
            animate={{ opacity: collapsed ? 0 : 1, filter: collapsed ? "blur(4px)" : "blur(0px)" }}
            transition={{ duration: collapsed ? 0.25 : 0.5, delay: collapsed ? 0 : 0.2 }}
            className="flex min-w-0 flex-1 items-center gap-3"
          >
            <span className="relative h-6 min-w-0 flex-1 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={activeLabel}
                  initial={{ y: 18, opacity: 0, filter: "blur(4px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -18, opacity: 0, filter: "blur(4px)" }}
                  transition={spring}
                  className="absolute inset-0 truncate text-[0.98rem] leading-6 font-medium tracking-[-0.015em] whitespace-nowrap"
                >
                  {activeLabel}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className={clsx("shrink-0 rounded-full px-4 py-2 text-[0.85rem] font-medium", night ? "bg-star text-night" : "bg-ink text-paper-3")}>
              Isi
            </span>
          </motion.span>
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <button aria-label="Tutup daftar isi" className="absolute inset-0 bg-night/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Daftar isi"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 34 }}
              drag="y"
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 90 || info.velocity.y > 500) setOpen(false);
              }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-[28px] bg-paper-3 text-ink shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.5)]"
            >
              {/* Drag only from the header so the list can scroll natively */}
              <div className="shrink-0 touch-none px-5 pt-3 pb-3" onPointerDown={(e) => dragControls.start(e)}>
                <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-ink/15" />
                <p className="t-small mb-3 px-2 text-ink-muted">{site.subtitle}</p>
                <QuizLink
                  onClick={() => setOpen(false)}
                  className="h-12 w-full bg-fern text-[0.98rem] text-paper-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_24px_-12px_rgba(22,79,111,0.7)]"
                />
              </div>
              <div
                data-lenis-prevent
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(env(safe-area-inset-bottom)+88px)]"
              >
                <ol>
                  {sections.map((s, i) => {
                    const on = s.id === active;
                    return (
                      <li key={s.id}>
                        <button
                          onClick={() => go(s.id)}
                          className={clsx(
                            "flex min-h-12 w-full items-center gap-4 rounded-2xl px-3 text-left text-[1.02rem] font-medium tracking-[-0.015em] transition-colors",
                            on ? "bg-ink text-paper-3" : "hover:bg-ink/5",
                          )}
                        >
                          <span className={clsx("t-num w-6 text-[0.8rem]", on ? "text-paper-3/60" : "text-ink-muted")}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="flex-1">{s.label}</span>
                          <span
                            aria-hidden
                            className={clsx("size-2 rounded-full", s.theme === "night" ? "bg-night" : "bg-sun", on && "ring-2 ring-paper-3/40")}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
