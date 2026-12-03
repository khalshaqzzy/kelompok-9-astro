"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Kicker, spring } from "@/components/ui";
import { supportSteps, zones } from "@/data/study";

/* ---------- Zonation rings ---------- */
function Zonasi() {
  const [z, setZ] = useState("inti");
  const zone = zones.find((x) => x.id === z)!;
  const rings = [
    { id: "luar", r: 150, fill: "#dde3d5", stroke: "rgba(28,42,34,0.12)" },
    { id: "penyangga", r: 104, fill: "#c9dcae", stroke: "rgba(85,122,40,0.35)" },
    { id: "inti", r: 58, fill: "#1f6f9a", stroke: "rgba(22,79,111,0.6)" },
  ];
  return (
    <div className="panel-paper grid gap-6 rounded-[32px] p-5 md:grid-cols-[1fr_1fr] md:items-center md:p-8">
      <div className="relative mx-auto w-full max-w-[340px]">
        <svg viewBox="0 0 320 320" className="w-full" role="group" aria-label="Zonasi perlindungan langit">
          {rings.map((r) => {
            const active = r.id === z;
            return (
              <motion.circle
                key={r.id}
                cx="160"
                cy="160"
                r={r.r}
                fill={r.fill}
                stroke={active ? "#1c2a22" : r.stroke}
                strokeWidth={active ? 2 : 1}
                animate={{ scale: active ? 1.025 : 1 }}
                transition={spring}
                style={{ originX: "160px", originY: "160px", cursor: "pointer" }}
                onClick={() => setZ(r.id)}
                role="button"
                tabIndex={0}
                aria-label={zones.find((x) => x.id === r.id)!.name}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setZ(r.id)}
              />
            );
          })}
          {/* lake */}
          <ellipse cx="160" cy="164" rx="30" ry="18" fill="#164f6f" pointerEvents="none" />
          {[138, 150, 172, 184].map((x, i) => (
            <path key={x} d={`M${x - 4} ${142 + (i % 2) * 2} l4 -7 l4 7z`} fill="#f3f5ef" opacity=".9" pointerEvents="none" />
          ))}
          <text x="160" y="22" textAnchor="middle" className="pointer-events-none fill-ink-muted text-[10px]">
            Kota dan kabupaten
          </text>
          <text x="160" y="72" textAnchor="middle" className="pointer-events-none fill-leaf-deep text-[10px]">
            Jalur dan Ranupani
          </text>
          <text x="160" y="200" textAnchor="middle" className="pointer-events-none fill-paper-3 text-[10px]">
            Danau dan kemah
          </text>
        </svg>
      </div>
      <div>
        <div className="flex gap-1.5" role="tablist" aria-label="Pilih zona">
          {zones.map((x) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={x.id === z}
              onClick={() => setZ(x.id)}
              className={clsx(
                "relative rounded-full px-3.5 py-2 text-[0.88rem] font-medium transition-colors",
                x.id === z ? "text-paper-3" : "text-ink-muted hover:text-ink",
              )}
            >
              {x.id === z && <motion.span layoutId="zone-pill" transition={spring} className="absolute inset-0 -z-0 rounded-full bg-ink" />}
              <span className="relative">{x.name.replace("Zona ", "").replace(/^./, (c) => c.toUpperCase())}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={z} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }} className="mt-5">
            <h3 className="text-[1.6rem] leading-tight font-medium tracking-[-0.03em]">{zone.name}</h3>
            <p className="t-small text-ink-muted">{zone.where}</p>
            <ul className="mt-4 space-y-2">
              {zone.rules.map((r) => (
                <li key={r} className="flex gap-3 text-[1rem] leading-snug text-ink-2">
                  <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-fern" aria-hidden>
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------- Lamp demo ---------- */
const toggles = [
  { id: "tudung", label: "Tudungi", note: "Pelindung penuh, cahaya hanya ke bawah" },
  { id: "hangat", label: "Hangatkan", note: "Warna kuning hangat, sekitar 2.200 K" },
  { id: "redup", label: "Redupkan", note: "Seterang yang diperlukan saja" },
  { id: "timer", label: "Pakai timer", note: "Menyala hanya saat dibutuhkan" },
] as const;

function Lampu() {
  const [t, setT] = useState<Record<string, boolean>>({});
  const shield = !!t.tudung;
  const warm = !!t.hangat;
  const dim = !!t.redup;
  const off = !!t.timer;
  const intensity = off ? 0.08 : dim ? 0.55 : 1;
  const up = off ? 0 : shield ? 0 : dim ? 0.55 : 1;
  const skyPct = Math.round(up * (warm ? 0.7 : 1) * 100);
  const color = warm ? "255,176,92" : "214,232,255";

  return (
    <div className="panel-paper overflow-hidden rounded-[32px] md:grid md:grid-cols-[1.05fr_1fr]">
      <div className="relative h-[340px] overflow-hidden bg-[linear-gradient(180deg,#0a1a22,#163240)] md:h-auto md:min-h-[420px]">
        {/* stars dimmed by uplight */}
        <div className="absolute inset-0">
          {Array.from({ length: 46 }, (_, i) => (
            <motion.span
              key={i}
              className="absolute size-[2px] rounded-full bg-star"
              style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 55}%` }}
              animate={{ opacity: 1 - skyPct / 110 + (i % 3) * 0.05 }}
              transition={{ duration: 0.6 }}
            />
          ))}
        </div>
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: skyPct / 100 }}
          transition={{ duration: 0.6 }}
          style={{ background: `radial-gradient(ellipse 80% 60% at 50% 30%, rgba(${color},0.35), transparent 70%)` }}
        />
        <svg viewBox="0 0 300 340" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMax meet" aria-hidden>
          <defs>
            <linearGradient id="cone" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={`rgb(${color})`} stopOpacity={0.85 * intensity} />
              <stop offset="1" stopColor={`rgb(${color})`} stopOpacity="0" />
            </linearGradient>
            <radialGradient id="pool">
              <stop offset="0" stopColor={`rgb(${color})`} stopOpacity={0.6 * intensity} />
              <stop offset="1" stopColor={`rgb(${color})`} stopOpacity="0" />
            </radialGradient>
            <radialGradient id="up">
              <stop offset="0" stopColor={`rgb(${color})`} stopOpacity={0.55 * up} />
              <stop offset="1" stopColor={`rgb(${color})`} stopOpacity="0" />
            </radialGradient>
          </defs>
          <motion.ellipse cx="150" cy="128" rx="120" ry="110" fill="url(#up)" animate={{ opacity: up }} transition={{ duration: 0.5 }} />
          <motion.path
            d={shield ? "M138 132 L102 320 L198 320 L162 132Z" : "M138 132 L40 320 L260 320 L162 132Z"}
            fill="url(#cone)"
            animate={{ opacity: intensity }}
            transition={{ duration: 0.5 }}
          />
          <ellipse cx="150" cy="322" rx={shield ? 70 : 130} ry="12" fill="url(#pool)" />
          <rect x="146" y="132" width="8" height="200" rx="2" fill="#24343c" />
          <rect x="0" y="328" width="300" height="12" fill="#0b1c22" />
          <motion.path
            animate={{ d: shield ? "M124 132 Q150 108 176 132 L170 136 L130 136Z" : "M138 128 Q150 120 162 128 L160 132 L140 132Z" }}
            transition={spring}
            fill="#2e4048"
          />
          <motion.circle cx="150" cy="134" r="6" fill={`rgb(${color})`} animate={{ opacity: off ? 0.25 : 1 }} />
        </svg>
        <div className="absolute top-4 left-4 rounded-2xl bg-night/70 px-3 py-2 ring-1 ring-white/10 backdrop-blur">
          <p className="text-[0.7rem] text-night-muted">Cahaya ke langit</p>
          <p className="t-num text-[1.4rem] leading-none font-medium text-star">{skyPct}%</p>
        </div>
      </div>
      <div className="p-5 md:p-8">
        <h3 className="t-h3">Lampu yang ramah langit</h3>
        <p className="t-small mt-1 text-ink-muted">Lima prinsip pencahayaan luar ruang yang bertanggung jawab (DarkSky International & IES, 2020). Coba terapkan satu per satu.</p>
        <div className="mt-5 grid gap-2">
          {toggles.map((x) => {
            const active = !!t[x.id];
            return (
              <button
                key={x.id}
                role="switch"
                aria-checked={active}
                onClick={() => setT((s) => ({ ...s, [x.id]: !s[x.id] }))}
                className={clsx(
                  "flex items-center justify-between gap-4 rounded-2xl p-3.5 text-left ring-1 transition-colors",
                  active ? "bg-ink text-paper-3 ring-ink" : "bg-paper/60 ring-ink/10 hover:bg-paper",
                )}
              >
                <span>
                  <span className="block text-[0.98rem] font-medium tracking-[-0.01em]">{x.label}</span>
                  <span className={clsx("t-small block", active ? "text-paper-3/70" : "text-ink-muted")}>{x.note}</span>
                </span>
                <span className={clsx("relative h-6 w-10 shrink-0 rounded-full transition-colors", active ? "bg-sun" : "bg-ink/15")}>
                  <motion.span layout transition={spring} className={clsx("absolute top-0.5 size-5 rounded-full bg-paper-3 shadow", active ? "right-0.5" : "left-0.5")} />
                </span>
              </button>
            );
          })}
        </div>
        <p className="t-small mt-4 text-ink-muted">
          Prinsip kelima: <span className="text-ink">pastikan cahayanya memang bermanfaat</span>. Jika tidak diperlukan, jangan dipasang.
        </p>
      </div>
    </div>
  );
}

export function Mitigasi() {
  return (
    <section id="mitigasi" data-section="mitigasi" data-theme="paper" className="grain relative bg-paper pb-24 text-ink md:pb-36">
      <div className="wrap">
        <div className="max-w-2xl">
          <Kicker tone="paper">Rekomendasi mitigasi</Kicker>
          <h2 className="t-h2">Menjaga malam tetap gelap, dari danau sampai kota.</h2>
          <p className="t-lead mt-5 text-ink-2">
            Mitigasi mengikuti pola zona inti dan penyangga ala International Dark Sky Reserve. Makin dekat ke danau, makin ketat aturannya.
          </p>
        </div>
        <div className="mt-10 space-y-4 md:space-y-5">
          <Zonasi />
          <Lampu />
        </div>
        <div className="mt-14">
          <h3 className="t-h3">Langkah pendukung</h3>
          <ol className="mt-5 grid gap-3 md:grid-cols-4">
            {supportSteps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                className="rounded-[24px] bg-paper-3/70 p-5 ring-1 ring-ink/8"
              >
                <span className="t-small text-ink-muted">{i === 3 ? "Jangka panjang" : "Segera"}</span>
                <p className="mt-2 text-[1.08rem] font-medium tracking-[-0.02em]">{s.title}</p>
                <p className="t-body mt-1.5 text-[0.95rem] leading-snug text-ink-2">{s.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
