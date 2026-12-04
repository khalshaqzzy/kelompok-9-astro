"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Img } from "@/components/Img";
import { Kicker, Segmented, spring } from "@/components/ui";
import { attractions, constraints } from "@/data/study";

function Carousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    setIdx(Math.round(el.scrollLeft / (card.offsetWidth + 12)));
  };
  const go = (i: number) => {
    const el = ref.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  return (
    <div className="mt-10">
      <div
        ref={ref}
        onScroll={onScroll}
        data-lenis-prevent-wheel
        className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 md:gap-4"
      >
        {attractions.map((a, i) => (
          <motion.article
            key={a.key}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.91, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
            className="group relative aspect-[4/5] w-[78%] shrink-0 snap-start overflow-hidden rounded-[28px] bg-night-3 ring-1 ring-white/10 sm:w-[46%] md:w-[31%]"
          >
            <Img
              src={a.image}
              alt={a.title}
              className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-soft)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
            <div className="absolute inset-x-5 bottom-5">
              <h3 className="text-[1.45rem] leading-[1.1] font-medium tracking-[-0.03em] text-star">{a.title}</h3>
              <p className="t-body mt-2 text-[0.95rem] leading-snug text-star-2">{a.body}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-1.5" role="tablist" aria-label="Pilih kartu">
        {attractions.map((a, i) => (
          <button
            key={a.key}
            role="tab"
            aria-selected={i === idx}
            aria-label={a.title}
            onClick={() => go(i)}
            className="grid h-8 place-items-center px-0.5"
          >
            <motion.span
              layout
              transition={spring}
              className={clsx("block h-1.5 rounded-full", i === idx ? "w-7 bg-star" : "w-1.5 bg-white/25")}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function Altitude() {
  const [obj, setObj] = useState<"galaksi" | "lmc">("galaksi");
  const alt = obj === "galaksi" ? 69 : 28;
  const R = 130;
  const cx = 160;
  const cy = 160;
  const a = (alt * Math.PI) / 180;
  const px = cx + Math.cos(a) * R * (obj === "galaksi" ? 0.35 : -0.9);
  const py = cy - Math.sin(a) * R;
  return (
    <div className="panel-night rounded-[28px] p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="t-h3">Posisi objek di langit</h3>
        <Segmented
          label="Pilih objek"
          value={obj}
          onChange={setObj}
          options={[
            { value: "galaksi", label: "Pusat galaksi" },
            { value: "lmc", label: "Awan Magellan Besar" },
          ]}
        />
      </div>
      <svg
        viewBox="0 0 320 180"
        className="mt-4 w-full"
        role="img"
        aria-label={`${obj === "galaksi" ? "Pusat galaksi" : "Awan Magellan Besar"} mencapai ketinggian sekitar ${alt} derajat`}
      >
        <defs>
          <linearGradient id="skyglow" x1="0" x2="0" y1="1" y2="0">
            <stop offset="0" stopColor="#f0a456" stopOpacity=".45" />
            <stop offset=".35" stopColor="#f0a456" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="url(#skyglow)" stroke="rgba(231,240,236,0.18)" />
        {[30, 60].map((d) => {
          const rr = (d * Math.PI) / 180;
          return (
            <g key={d}>
              <path d={`M${cx - R * Math.cos(rr)} ${cy - R * Math.sin(rr)} L${cx} ${cy}`} stroke="rgba(231,240,236,0.08)" />
              <text x={cx - R * Math.cos(rr) - 6} y={cy - R * Math.sin(rr)} textAnchor="end" className="t-num fill-night-muted text-[9px]">
                {d}°
              </text>
            </g>
          );
        })}
        <path d="M0 160 C 40 128, 70 132, 100 150 L 100 160Z" fill="#0b1c22" />
        <path d="M230 160 C 260 140, 290 136, 320 150 L 320 160Z" fill="#0b1c22" />
        <line x1="0" x2="320" y1={cy} y2={cy} stroke="rgba(231,240,236,0.25)" />
        <motion.line
          x1={cx}
          y1={cy}
          animate={{ x2: px, y2: py }}
          transition={spring}
          stroke="rgba(231,240,236,0.5)"
          strokeDasharray="3 3"
        />
        <motion.circle
          animate={{ cx: px, cy: py }}
          transition={spring}
          r={obj === "galaksi" ? 10 : 7}
          fill={obj === "galaksi" ? "#f3e7cf" : "#cfe2ef"}
          opacity=".95"
        />
        <motion.circle
          animate={{ cx: px, cy: py }}
          transition={spring}
          r="22"
          fill={obj === "galaksi" ? "#f3e7cf" : "#cfe2ef"}
          opacity=".12"
        />
        <text x={cx} y={cy + 16} textAnchor="middle" className="fill-night-muted text-[9px]">
          cakrawala
        </text>
      </svg>
      <p className="t-display t-num mt-1 text-[3rem]">≈ {alt}°</p>
      <p className="t-small mt-1 text-star-2">
        {obj === "galaksi"
          ? "Di lintang ±8° LS, pusat galaksi melintas tinggi, jauh dari skyglow cakrawala."
          : "Hanya mencapai sekitar 28°, sehingga mudah terhalang punggungan bukit dan pendaran kota."}
      </p>
    </div>
  );
}

export function Potensi() {
  return (
    <section
      id="potensi"
      data-section="potensi"
      data-theme="night"
      className="night relative overflow-hidden bg-night pb-24 text-star md:pb-36"
    >
      <div className="wrap">
        <div className="max-w-2xl">
          <Kicker>Potensi astrowisata</Kicker>
          <h2 className="t-h2">Yang bisa dilihat di Ranu Kumbolo.</h2>
          <p className="t-lead mt-5 text-star-2">
            Di langit Bortle 4, Bima Sakti tampak jelas tanpa alat. Musim kemarau memberi langit cerah dan posisi pusat galaksi yang tinggi.
          </p>
        </div>
        <Carousel />

        <div className="mt-16 grid gap-4 md:grid-cols-[1fr_1fr] md:gap-5">
          <Altitude />
          <div className="panel-night rounded-[28px] p-5 md:p-7">
            <h3 className="t-h3">Kendala operasional</h3>
            <ul className="mt-5 grid gap-2">
              {constraints.map((c) => (
                <li key={c.title} className="flex gap-3 rounded-2xl bg-white/[0.035] p-3.5 ring-1 ring-white/[0.05]">
                  <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-lamp shadow-[0_0_12px_rgba(240,164,86,0.8)]" />
                  <span>
                    <span className="block text-[0.98rem] font-medium tracking-[-0.01em]">{c.title}</span>
                    <span className="t-small block text-star-2">{c.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
