"use client";

import clsx from "clsx";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Img } from "@/components/Img";
import { Disclosure, Kicker, Segmented, spring } from "@/components/ui";
import { categories, criteria, scenarios, type SiteId } from "@/data/study";
import { baseScores, category, fmt, weightedScore } from "@/lib/sky";

const bands = [
  { from: 1, to: 2, label: "Belum layak", color: "#c9cfc3" },
  { from: 2, to: 3, label: "Layak bersyarat", color: "#e8c547" },
  { from: 3, to: 4, label: "Layak", color: "#7fa845" },
  { from: 4, to: 5, label: "Sangat layak", color: "#1f6f9a" },
];

function Gauge({ score, label, accent }: { score: number; label: string; accent: string }) {
  const mv = useMotionValue(score);
  const text = useTransform(mv, (v) => fmt(v, 2));
  const angle = useTransform(mv, (v) => -90 + ((v - 1) / 4) * 180);
  useEffect(() => {
    const c = animate(mv, score, { type: "spring", stiffness: 56, damping: 18 });
    return () => c.stop();
  }, [score, mv]);
  const R = 92;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => {
      const r = ((a - 90) * Math.PI) / 180;
      return [110 + R * Math.cos(r), 112 + R * Math.sin(r)];
    };
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <div className="relative">
      <svg viewBox="0 0 220 130" className="w-full">
        {bands.map((b) => (
          <path
            key={b.label}
            d={arc(-90 + ((b.from - 1) / 4) * 180 + 1.2, -90 + ((b.to - 1) / 4) * 180 - 1.2)}
            stroke={b.color}
            strokeWidth="14"
            fill="none"
            strokeLinecap="butt"
            opacity=".9"
          />
        ))}
        {[1, 2, 3, 4, 5].map((v) => {
          const r = ((-90 + ((v - 1) / 4) * 180 - 90) * Math.PI) / 180;
          return (
            <text
              key={v}
              x={110 + 70 * Math.cos(r)}
              y={112 + 70 * Math.sin(r) + 3}
              textAnchor="middle"
              className="t-num fill-ink-muted text-[9px]"
            >
              {v}
            </text>
          );
        })}
        <motion.g style={{ rotate: angle, originX: "110px", originY: "112px" }}>
          <line x1="110" y1="112" x2="110" y2="30" stroke={accent} strokeWidth="3" strokeLinecap="round" />
        </motion.g>
        <circle cx="110" cy="112" r="7" fill={accent} />
        <circle cx="110" cy="112" r="3" fill="#f3f5ef" />
      </svg>
      <div className="-mt-3 text-center">
        <motion.p className="t-display t-num text-[3.6rem] leading-none text-ink">{text}</motion.p>
        <div className="relative mx-auto mt-2 h-8 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={label}
              initial={{ y: 20, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.9 }}
              transition={spring}
              className="inline-block rounded-full px-3 py-1 text-[0.85rem] font-medium"
              style={{ background: bands.find((b) => b.label === label)?.color + "33", color: "#1c2a22" }}
            >
              {label}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Dots({ value, base, color }: { value: number; base: number; color: string }) {
  return (
    <span className="flex gap-1" aria-label={`Skor ${value} dari 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= value;
        const added = filled && i > base;
        return (
          <motion.span
            key={i}
            layout
            className={clsx("size-2.5 rounded-full", !filled && "bg-ink/10")}
            animate={{ scale: added ? [1, 1.5, 1] : 1, backgroundColor: filled ? (added ? "#d08a3c" : color) : "rgba(28,42,34,0.1)" }}
            transition={{ duration: 0.59 }}
          />
        );
      })}
    </span>
  );
}

export function Kelayakan() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const [focus, setFocus] = useState<SiteId>("rk");

  const scores = useMemo(() => {
    const out = { rk: baseScores("rk"), ruteng: baseScores("ruteng") };
    for (const s of scenarios) if (on[s.id]) out[s.site] = { ...out[s.site], [s.key]: s.to };
    return out;
  }, [on]);

  const rk = weightedScore(scores.rk);
  const ru = weightedScore(scores.ruteng);
  const base = { rk: baseScores("rk"), ruteng: baseScores("ruteng") };

  return (
    <section id="kelayakan" data-section="kelayakan" data-theme="paper" className="grain relative bg-paper text-ink">
      {/* Dawn band */}
      <div
        aria-hidden
        className="relative h-[46svh] overflow-hidden bg-[linear-gradient(180deg,#0a1a22_0%,#163240_26%,#3d5a63_44%,#c9967a_66%,#e9c9a2_80%,#e8ece3_100%)]"
      >
        <div className="absolute inset-x-0 bottom-[-12%] flex justify-center">
          <motion.div
            initial={{ y: "45%", opacity: 0.6 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 3.12, ease: [0.22, 1, 0.36, 1] }}
            className="w-[min(70vw,420px)]"
          >
            <Img src="/images/art/flower-ochre.png" alt="" className="h-auto w-full" />
          </motion.div>
        </div>
        <p className="wrap t-small absolute inset-x-0 top-10 text-center text-star/70">Fajar di Ranupani</p>
      </div>

      <div className="wrap relative pt-12 pb-24 md:pb-36">
        <div className="max-w-2xl">
          <Kicker tone="paper">Matriks kelayakan</Kicker>
          <h2 className="t-h2">Langitnya siap. Infrastrukturnya belum.</h2>
          <p className="t-lead mt-5 text-ink-2">
            Dua belas kriteria lingkungan dan operasional wisata, masing-masing berbobot dan dinilai 1–5.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          {[
            { id: "rk" as const, name: "Ranu Kumbolo", score: rk, accent: "#1f6f9a" },
            { id: "ruteng" as const, name: "TWA Ruteng", score: ru, accent: "#557a28" },
          ].map((s) => (
            <div key={s.id} className="panel-paper rounded-[28px] p-5 md:p-7">
              <div className="flex items-baseline justify-between">
                <h3 className="t-h3">{s.name}</h3>
                <span className="t-small text-ink-muted">{s.id === "rk" ? "Lokasi utama" : "Pembanding"}</span>
              </div>
              <div className="mx-auto mt-2 max-w-[300px]">
                <Gauge score={s.score} label={category(s.score)} accent={s.accent} />
              </div>
            </div>
          ))}
        </div>

        {/* Scenarios */}
        <div className="panel-paper mt-4 rounded-[28px] p-5 md:mt-5 md:p-7">
          <h3 className="t-h3">Bagaimana jika…</h3>
          <div className="mt-5 grid gap-2 md:grid-cols-3">
            {scenarios.map((s) => {
              const active = !!on[s.id];
              const c = criteria.find((x) => x.key === s.key)!;
              return (
                <button
                  key={s.id}
                  role="switch"
                  aria-checked={active}
                  onClick={() => setOn((o) => ({ ...o, [s.id]: !o[s.id] }))}
                  className={clsx(
                    "flex min-h-[76px] items-start gap-3 rounded-2xl p-4 text-left ring-1 transition-[background-color,box-shadow] duration-300",
                    active ? "bg-ink text-paper-3 ring-ink" : "bg-paper/60 ring-ink/10 hover:bg-paper",
                  )}
                >
                  <span
                    className={clsx("relative mt-0.5 h-6 w-10 shrink-0 rounded-full transition-colors", active ? "bg-sun" : "bg-ink/15")}
                  >
                    <motion.span
                      layout
                      transition={spring}
                      className={clsx("absolute top-0.5 size-5 rounded-full bg-paper-3 shadow", active ? "right-0.5" : "left-0.5")}
                    />
                  </span>
                  <span>
                    <span className="block text-[0.95rem] leading-snug font-medium tracking-[-0.01em]">{s.label}</span>
                    <span className={clsx("t-small mt-1 block", active ? "text-paper-3/70" : "text-ink-muted")}>
                      {s.site === "rk" ? "Ranu Kumbolo" : "Ruteng"}: {c.name.toLowerCase()} {c[s.site]} → {s.to}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <AnimatePresence>
            {on.pemandu && on.fasilitas && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="t-body overflow-hidden pt-4 text-ink-2"
              >
                Dua langkah ini cukup membawa Ranu Kumbolo ke kategori <span className="font-medium text-ink">layak</span>. Namun polusi
                cahaya punya bobot terbesar dan terus naik, sehingga langitnya tetap harus dijaga.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Table */}
        <div className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h3 className="t-h3">Rincian 12 kriteria</h3>
            <Segmented
              tone="paper"
              label="Tampilkan dasar skor"
              value={focus}
              onChange={setFocus}
              options={[
                { value: "rk", label: "Ranu Kumbolo" },
                { value: "ruteng", label: "Ruteng" },
              ]}
            />
          </div>
          <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
            {criteria.map((c) => (
              <li
                key={c.key}
                className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 py-4 md:grid-cols-[1.4fr_0.5fr_auto_auto] md:gap-x-8"
              >
                <div className="col-start-2 row-start-1 md:col-start-1">
                  <p className="text-[0.98rem] font-medium tracking-[-0.01em]">{c.name}</p>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={focus}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="t-small mt-0.5 text-ink-muted"
                    >
                      {c.basis}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <div className="col-span-2 flex items-center gap-2 md:col-span-1 md:col-start-2 md:row-start-1">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/8 md:max-w-24">
                    <motion.span
                      className="block h-full rounded-full bg-ink/40"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(c.weight / 15) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.04, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                  <span className="t-num t-small w-9 text-ink-muted">{c.weight}%</span>
                </div>
                <div className="col-start-1 row-start-1 flex flex-col items-start gap-1.5 self-start pt-1.5 md:col-start-3 md:items-end md:self-center md:pt-0 md:row-start-auto md:flex-row md:items-center md:gap-6">
                  <span className="flex items-center gap-2">
                    <span className="t-small hidden text-ink-muted md:inline">RK</span>
                    <Dots value={scores.rk[c.key]} base={base.rk[c.key]} color="#1f6f9a" />
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="t-small hidden text-ink-muted md:inline">Ruteng</span>
                    <Dots value={scores.ruteng[c.key]} base={base.ruteng[c.key]} color="#557a28" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-5 text-[0.78rem] text-ink-muted md:hidden">
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-fern" /> Baris atas: Ranu Kumbolo
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-leaf-deep" /> Baris bawah: Ruteng
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="t-h3">Kategori nilai</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {[...categories].reverse().map((c, i, arr) => (
                <li key={c.label} className="rounded-2xl bg-paper-3/70 p-3 ring-1 ring-ink/8">
                  <span className="t-num block text-[1.05rem] font-medium">
                    {i === 0 ? "< 2,00" : i === arr.length - 1 ? "≥ 4,00" : `${fmt(c.min, 2)}–${fmt(c.min + 0.99, 2)}`}
                  </span>
                  <span className="t-small text-ink-muted">{c.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Disclosure tone="paper" title="Catatan tentang skor">
              <p className="t-body text-[0.98rem] text-ink-2">
                Skor ini berbasis data sekunder. Nilai polusi cahaya Ruteng bisa lebih baik jika diukur lebih jauh dari kota. Bagi Ranu
                Kumbolo, akses kendaraan sangat menentukan, sehingga Ranupani penting sebagai basecamp.
              </p>
            </Disclosure>
            <Disclosure tone="paper" title="Mengapa Ruteng lebih tinggi?">
              <p className="t-body text-[0.98rem] text-ink-2">
                Pada kriteria lingkungan seperti musim, polusi cahaya, dan polusi udara, skor kedua kawasan hampir sama. Selisihnya datang
                dari akses jalan raya, penginapan, fasilitas, dan kedekatan dengan layanan kesehatan. Kelemahan Ruteng ada pada cuaca yang
                lebih sering hujan dan belum adanya sistem pemandu.
              </p>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  );
}
