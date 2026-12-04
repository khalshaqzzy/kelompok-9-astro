"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Crossfade, usePreload } from "@/components/Crossfade";
import { Kicker, spring } from "@/components/ui";
import { lampSrc, zonasiSrc } from "@/data/assets";
import { supportSteps, zones } from "@/data/study";

/* ---------- Zonation rings ---------- */
function Zonasi() {
  const [z, setZ] = useState("inti");
  const zone = zones.find((x) => x.id === z)!;
  // Area ketuk tak terlihat di atas ilustrasi, kira-kira mengikuti cincin zona.
  const rings = [
    { id: "luar", r: 156 },
    { id: "penyangga", r: 122 },
    { id: "inti", r: 80 },
  ];
  usePreload(zones.map((x) => zonasiSrc(x.id)));
  return (
    <div className="panel-paper grid gap-6 rounded-[32px] p-4 md:grid-cols-[1.05fr_1fr] md:items-center md:p-8">
      <div className="relative mx-auto aspect-square w-full max-w-[460px]">
        <Crossfade
          src={zonasiSrc(z)}
          alt={`Peta zonasi, ${zone.name} disorot`}
          className="absolute inset-0 rounded-[24px]"
          duration={750}
          small
        />
        <svg viewBox="0 0 320 320" className="absolute inset-0 size-full" role="group" aria-label="Ketuk zona pada peta">
          {rings.map((r) => (
            <circle
              key={r.id}
              cx="160"
              cy="160"
              r={r.r}
              fill="transparent"
              className="cursor-pointer outline-none focus-visible:stroke-ink focus-visible:stroke-2"
              onClick={() => setZ(r.id)}
              role="button"
              tabIndex={0}
              aria-label={zones.find((x) => x.id === r.id)!.name}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setZ(r.id)}
            />
          ))}
        </svg>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={z}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={spring}
            className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-paper-3/90 px-3 py-1.5 text-[0.8rem] font-medium text-ink shadow-sm ring-1 ring-ink/10 backdrop-blur"
          >
            {zone.where}
          </motion.span>
        </AnimatePresence>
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
          <motion.div
            key={z}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.29 }}
            className="mt-5"
          >
            <h3 className="text-[1.6rem] leading-tight font-medium tracking-[-0.03em]">{zone.name}</h3>
            <p className="t-small text-ink-muted">{zone.where}</p>
            <ul className="mt-4 space-y-2">
              {zone.rules.map((r) => (
                <li key={r} className="flex gap-3 text-[1rem] leading-snug text-ink-2">
                  <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-fern" aria-hidden>
                    <path
                      d="M3 8.5l3 3 7-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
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
  const up = off ? 0 : shield ? 0 : dim ? 0.55 : 1;
  const skyPct = Math.round(up * (warm ? 0.7 : 1) * 100);
  const src = lampSrc({ shield, warm, dim, timer: off });
  usePreload([
    lampSrc({ shield: !shield, warm, dim, timer: off }),
    lampSrc({ shield, warm: !warm, dim, timer: off }),
    lampSrc({ shield, warm, dim: !dim, timer: off }),
    lampSrc({ shield, warm, dim, timer: !off }),
  ]);

  return (
    <div className="panel-paper overflow-hidden rounded-[32px] md:grid md:grid-cols-[1.05fr_1fr]">
      <div className="relative aspect-square overflow-hidden bg-night md:aspect-auto md:min-h-[460px]">
        <Crossfade src={src} alt="Simulasi lampu jalan di Desa Ranupani" className="absolute inset-0" duration={690} />
        <div className="absolute top-4 left-4 w-40 rounded-2xl bg-night/70 px-3 py-2.5 ring-1 ring-white/10 backdrop-blur-md">
          <p className="text-[0.7rem] text-night-muted">Cahaya ke langit</p>
          <p className={clsx("t-num text-[1.5rem] leading-none font-medium transition-colors", skyPct > 40 ? "text-lamp" : "text-star")}>
            {skyPct}%
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-lamp" animate={{ width: `${skyPct}%` }} transition={spring} />
          </div>
        </div>
      </div>
      <div className="p-5 md:p-8">
        <h3 className="t-h3">Lampu yang ramah langit</h3>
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
                  <motion.span
                    layout
                    transition={spring}
                    className={clsx("absolute top-0.5 size-5 rounded-full bg-paper-3 shadow", active ? "right-0.5" : "left-0.5")}
                  />
                </span>
              </button>
            );
          })}
        </div>
        <p className="t-small mt-4 text-ink-muted">
          Aturan paling sederhana: <span className="text-ink">kalau lampu tidak diperlukan, jangan dipasang</span>.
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
          <Kicker tone="paper">Mitigasi</Kicker>
          <h2 className="t-h2">Menjaga malam tetap gelap, dari danau sampai kota.</h2>
          <p className="t-lead mt-5 text-ink-2">Penataan cahaya dibagi dalam tiga zona. Makin dekat ke danau, makin ketat aturannya.</p>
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
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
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
