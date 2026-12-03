"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Img } from "@/components/Img";
import { Mark } from "@/components/Nav";
import { scrollToId } from "@/components/SmoothScroll";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`relative top-[-0.08em] mx-[0.12em] inline-flex h-[1.55em] items-center gap-1.5 rounded-full bg-paper-3 px-[0.55em] align-middle font-display text-[0.62em] font-medium tracking-[-0.01em] text-ink shadow-[inset_0_1px_0_white,0_6px_16px_-8px_rgba(28,42,34,0.35)] ring-1 ring-ink/10 ${className}`}
    >
      {children}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bouquetY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section
      ref={ref}
      id="awal"
      data-section="awal"
      data-theme="paper"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-paper"
    >
      {/* Wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[10%] left-1/2 -z-10 w-[160%] max-w-[1600px] -translate-x-1/2 opacity-80 md:w-[110%]"
      >
        <Img src="/images/art/wash-teal.png" alt="" className="h-auto w-full" priority />
      </div>

      <motion.div
        style={reduce ? undefined : { y: textY }}
        className="wrap relative z-10 pt-[max(88px,calc(env(safe-area-inset-top)+72px))] md:pt-36"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="t-small mb-4 font-medium text-fern md:mb-6"
        >
          {site.subtitle}
        </motion.p>
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-10">
          <h1 className="t-display text-[clamp(4.2rem,21vw,11.5rem)] text-ink">
            <Line delay={0.15}>Malam</Line>
            <Line delay={0.28}>Langit</Line>
            <Line delay={0.41}>Semeru</Line>
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.75 }}
            className="max-w-[30rem] md:pb-4"
          >
            <p className="font-display text-[1.32rem] leading-[1.34] font-medium tracking-[-0.025em] text-ink min-[400px]:text-[1.45rem] md:text-[1.7rem]">
              Ranu Kumbolo
              <Chip className="pl-[0.2em]">
                <span className="relative size-[1.15em] overflow-hidden rounded-full bg-fern/30">
                  <Img src="/images/hero-dusk-m.jpg" alt="" className="absolute inset-0 size-full object-cover" priority />
                </span>
                2.461 mdpl
              </Chip>
              masih punya langit
              <Chip>
                <span className="size-[0.5em] rounded-full bg-fern" />
                Bortle 4
              </Chip>
              yang cukup gelap. Kami menguji apakah ia layak jadi destinasi astrowisata dan bagaimana menjaganya.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 md:mt-7 md:gap-3">
              <button
                onClick={() => scrollToId("senja")}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-ink pr-5 pl-4 text-[0.95rem] font-medium tracking-[-0.01em] text-paper-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_10px_24px_-10px_rgba(28,42,34,0.6)] transition-transform duration-300 ease-[var(--ease-spring)] active:scale-[0.97]"
              >
                <Mark className="size-5 text-sun transition-transform duration-500 group-hover:rotate-90" />
                Mulai membaca
              </button>
              <button
                onClick={() => scrollToId("kelayakan")}
                className="inline-flex h-12 items-center rounded-full bg-paper-3/70 px-4 md:px-5 text-[0.95rem] font-medium tracking-[-0.01em] text-ink ring-1 ring-ink/12 backdrop-blur transition-[background-color,transform] duration-300 hover:bg-paper-3 active:scale-[0.97]"
              >
                <span className="hidden min-[420px]:inline md:inline">Lihat skor&nbsp;</span>
                <span className="min-[420px]:hidden md:hidden">Skor&nbsp;</span>
                kelayakan
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bouquet: the one orchestrated load moment */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: bouquetY }}
        className="pointer-events-none relative mt-auto w-full tall-desk:absolute tall-desk:inset-x-0 tall-desk:bottom-0 tall-desk:mt-0"
      >
        <motion.div
          initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)", scale: 1.04, filter: "blur(10px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 2.2, ease, delay: 0.35 }}
          className="origin-bottom"
        >
          <div className="mx-auto -mb-[4%] w-[116%] -translate-x-[7%] pt-4 md:hidden">
            <Img src="/images/art/bouquet-m.png" alt="" className="h-auto w-full" priority />
          </div>
          <div className="mx-auto -mb-[3%] hidden w-full max-w-[1500px] md:mt-8 md:block tall-desk:mt-0 tall-desk:mb-0 tall-desk:translate-y-[44%]">
            <Img src="/images/art/bouquet-wide.png" alt="" className="h-auto w-full" priority />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
