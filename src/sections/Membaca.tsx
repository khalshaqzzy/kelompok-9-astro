"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Crossfade, usePreload } from "@/components/Crossfade";
import { bortleSrc } from "@/data/assets";
import { Kicker, spring } from "@/components/ui";
import { bortle } from "@/data/study";

const params = [
  {
    abbr: "SQM",
    name: "Kecerlangan langit",
    unit: "mag/arcsec²",
    body: "Diukur dengan Sky Quality Meter. Skalanya terbalik: makin besar angkanya, makin gelap langitnya. Langit alami sekitar 22.",
  },
  {
    abbr: "Bortle",
    name: "Kelas 1 sampai 9",
    unit: "visual",
    body: "Klasifikasi dari pengamatan mata: seberapa jelas Bima Sakti, berapa banyak bintang, dan objek redup apa yang masih tampak.",
  },
  {
    abbr: "NELM",
    name: "Magnitudo batas mata telanjang",
    unit: "magnitudo",
    body: "Bintang paling redup yang masih terlihat tanpa alat. Makin besar nilainya, makin redup bintang yang tertangkap mata.",
  },
];

const markers: Record<number, { label: string; tone: string }[]> = {
  3: [{ label: "Ruteng 2012", tone: "bg-moss text-night" }],
  4: [{ label: "Ranu Kumbolo", tone: "bg-sky text-night" }, { label: "Ruteng 2025", tone: "bg-moss/25 text-moss ring-1 ring-moss/40" }],
};

export function Membaca() {
  const [cls, setCls] = useState(4);
  const b = bortle[cls - 1];
  usePreload([cls - 1, cls + 1].filter((c) => c >= 1 && c <= 9).map(bortleSrc));

  return (
    <section id="membaca" data-section="membaca" data-theme="night" className="night relative bg-night pb-24 text-star md:pb-36">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-[1fr_1.05fr] md:items-start md:gap-16">
          <div className="md:sticky md:top-28">
            <Kicker>Cara membaca langit</Kicker>
            <h2 className="t-h2">Seberapa gelap yang disebut gelap?</h2>
            <p className="t-lead mt-5 text-star-2">
              Kualitas langit malam dinilai dengan tiga ukuran yang saling melengkapi. Satu kuantitatif, satu visual, satu dari batas kemampuan mata.
            </p>
            <dl className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {params.map((p) => (
                <div key={p.abbr} className="grid grid-cols-[5.5rem_1fr] gap-4 py-5">
                  <dt>
                    <span className="block text-[1.15rem] font-medium tracking-[-0.02em] text-star">{p.abbr}</span>
                    <span className="t-small text-night-muted">{p.unit}</span>
                  </dt>
                  <dd>
                    <span className="block font-medium tracking-[-0.01em] text-star">{p.name}</span>
                    <span className="t-body mt-1 block text-[0.98rem] text-star-2">{p.body}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel-night rounded-[32px] p-4 md:p-6">
            <div className="relative mx-auto aspect-square w-full max-w-[460px]">
              <Crossfade
                src={bortleSrc(cls)}
                alt={`Simulasi langit kelas Bortle ${cls}: ${b.mw}`}
                className="absolute inset-0 rounded-full bg-night-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
                imgClassName="scale-[1.035]"
                duration={550}
              />
              <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(0,0,0,0.55)]" />
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/10" />
              {/* Compass */}
              {[
                ["U", "top-2 left-1/2 -translate-x-1/2"],
                ["S", "bottom-2 left-1/2 -translate-x-1/2"],
                ["T", "left-3 top-1/2 -translate-y-1/2"],
                ["B", "right-3 top-1/2 -translate-y-1/2"],
              ].map(([l, pos]) => (
                <span key={l} className={`absolute text-[0.7rem] font-medium text-star/80 [text-shadow:0_1px_6px_rgba(0,0,0,0.9)] ${pos}`}>
                  {l}
                </span>
              ))}
              <div className="absolute inset-x-0 bottom-[14%] flex justify-center gap-1.5">
                <AnimatePresence mode="popLayout">
                  {(markers[cls] ?? []).map((m) => (
                    <motion.span
                      key={m.label}
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.9 }}
                      transition={spring}
                      className={`rounded-full px-2.5 py-1 text-[0.75rem] font-medium ${m.tone}`}
                    >
                      {m.label}
                    </motion.span>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div role="radiogroup" aria-label="Pilih kelas Bortle" className="mt-5 grid grid-cols-9 gap-1">
              {bortle.map((x) => {
                const on = x.cls === cls;
                const hasMarker = !!markers[x.cls];
                return (
                  <button
                    key={x.cls}
                    role="radio"
                    aria-checked={on}
                    aria-label={`Kelas ${x.cls}: ${x.name}`}
                    onClick={() => setCls(x.cls)}
                    className={clsx(
                      "t-num relative h-12 rounded-xl text-[0.95rem] font-medium transition-colors",
                      on ? "text-night" : "text-star-2 hover:bg-white/5 hover:text-star",
                    )}
                    style={{
                      background: on ? undefined : `linear-gradient(180deg, transparent, rgba(240,164,86,${x.glow * 0.18}))`,
                    }}
                  >
                    {on && <motion.span layoutId="bortle-on" transition={spring} className="absolute inset-0 -z-0 rounded-xl bg-star" />}
                    <span className="relative">{x.cls}</span>
                    {hasMarker && !on && <span className="absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-sky" />}
                  </button>
                );
              })}
            </div>
            <div className="mt-1 flex justify-between px-1 text-[0.72rem] text-night-muted">
              <span>Paling gelap</span>
              <span>Paling terang</span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={cls}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mt-5 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/[0.06]"
              >
                <p className="text-[1.1rem] font-medium tracking-[-0.02em]">
                  Kelas {b.cls}: {b.name}
                </p>
                <p className="t-small mt-1 text-star-2">{b.mw}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <dt className="t-small text-night-muted">SQM</dt>
                    <dd className="t-num mt-0.5 text-[1.05rem] font-medium">{b.sqm}</dd>
                  </div>
                  <div>
                    <dt className="t-small text-night-muted">NELM</dt>
                    <dd className="t-num mt-0.5 text-[1.05rem] font-medium">{b.nelm}</dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>
            <p className="mt-3 px-1 text-[0.72rem] leading-relaxed text-night-muted">
              Simulasi ilustratif. Ambang SQM mengikuti Light Pollution Map, NELM mengikuti Bortle (2001).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
