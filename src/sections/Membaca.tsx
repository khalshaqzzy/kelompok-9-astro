"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Crossfade, usePreload } from "@/components/Crossfade";
import { bortleSrc, deco } from "@/data/assets";
import { Deco } from "@/components/Deco";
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
  4: [
    { label: "Ranu Kumbolo", tone: "bg-sky text-night" },
    { label: "Ruteng 2025", tone: "bg-moss/25 text-moss ring-1 ring-moss/40" },
  ],
};

export function Membaca() {
  const [cls, setCls] = useState(4);
  const b = bortle[cls - 1];
  usePreload([cls - 1, cls + 1].filter((c) => c >= 1 && c <= 9).map(bortleSrc));

  return (
    <section id="membaca" data-section="membaca" data-theme="night" className="night relative pb-24 text-star md:pb-36">
      {/* Sambungan cat air dengan bagian sebelumnya */}
      <Deco src={deco.band} className="inset-x-0 -top-52 h-[380px]" imgClassName="object-cover" opacity={0.34} blend="screen" />
      <Deco src={deco.crux} className="top-[-40px] right-[-60px] hidden w-[440px] md:block" opacity={0.32} blend="screen" />
      <div className="wrap relative">
        <div className="grid gap-10 md:grid-cols-[1fr_1.05fr] md:grid-rows-[auto_1fr] md:gap-x-16 md:gap-y-10">
          <div>
            <Kicker>Cara membaca langit</Kicker>
            <h2 className="t-h2">Seberapa gelap yang disebut gelap?</h2>
            <p className="t-lead mt-5 text-star-2">
              Kualitas langit malam dinilai dengan tiga ukuran yang saling melengkapi. Satu kuantitatif, satu visual, satu dari batas
              kemampuan mata.
            </p>
          </div>

          <div className="panel-night relative overflow-hidden rounded-[28px] p-3 md:col-start-2 md:row-span-2 md:row-start-1 md:p-5">
            <div className="relative mx-auto mt-2 aspect-square w-[92%] max-w-[440px] md:mt-3">
              <Deco
                src={deco.ring}
                className="inset-[-31%]"
                opacity={0.55}
                blend="screen"
                style={{ maskImage: "linear-gradient(to bottom, black 58%, transparent 76%)" }}
              />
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

            <div
              role="radiogroup"
              aria-label="Pilih kelas Bortle"
              className="relative mt-6 grid grid-cols-9 rounded-[16px] p-1 shadow-[inset_0_0_0_1px_rgba(231,240,236,0.08),inset_0_1px_2px_rgba(0,0,0,0.5)]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(6,17,23,0.9) 0%, rgba(22,50,64,0.85) 34%, rgba(240,164,86,0.22) 68%, rgba(240,164,86,0.5) 100%)",
              }}
            >
              {bortle.map((x) => {
                const on = x.cls === cls;
                return (
                  <button
                    key={x.cls}
                    role="radio"
                    aria-checked={on}
                    aria-label={`Kelas ${x.cls}: ${x.name}`}
                    onClick={() => setCls(x.cls)}
                    className={clsx(
                      "t-num relative h-11 rounded-[12px] text-[0.95rem] font-medium transition-colors",
                      on ? "text-night" : "text-star-2 hover:text-star",
                    )}
                  >
                    {on && (
                      <motion.span
                        layoutId="bortle-on"
                        transition={spring}
                        className="absolute inset-0 rounded-[12px] bg-star shadow-[0_6px_18px_-6px_rgba(124,195,221,0.6)]"
                      />
                    )}
                    <span className="relative">{x.cls}</span>
                  </button>
                );
              })}
            </div>
            {/* Posisi kedua kawasan pada skala */}
            <div className="mt-1.5 grid grid-cols-9 px-1" aria-hidden>
              {bortle.map((x) => (
                <span key={x.cls} className="flex h-2 justify-center gap-1">
                  {x.cls === 4 && <span className="size-1.5 rounded-full bg-sky" />}
                  {(x.cls === 3 || x.cls === 4) && <span className="size-1.5 rounded-full bg-moss" />}
                </span>
              ))}
            </div>
            <div className="t-caption mt-1 flex justify-between px-1 text-night-muted">
              <span>Paling gelap</span>
              <span>Paling terang</span>
            </div>
            <div className="t-caption mt-2 flex justify-center gap-4 text-star-2">
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-sky" /> Ranu Kumbolo
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-moss" /> TWA Ruteng, 2012 dan 2025
              </span>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={cls}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="tile-night mt-5 rounded-[18px] p-4 md:p-5"
              >
                <p className="text-[1.1rem] font-medium tracking-[-0.02em]">
                  Kelas {b.cls}: {b.name}
                </p>
                <p className="t-small mt-1 text-star-2">{b.mw}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3.5">
                  <div>
                    <dt className="t-caption text-night-muted">SQM, mag/arcsec²</dt>
                    <dd className="t-num mt-1 text-[1.15rem] font-medium tracking-[-0.015em]">{b.sqm}</dd>
                  </div>
                  <div>
                    <dt className="t-caption text-night-muted">NELM, magnitudo</dt>
                    <dd className="t-num mt-1 text-[1.15rem] font-medium tracking-[-0.015em]">{b.nelm}</dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>
            <p className="t-caption mt-3 px-1 pb-1 text-night-muted">
              Simulasi ilustratif. Ambang SQM mengikuti Light Pollution Map, NELM mengikuti Bortle (2001).
            </p>
          </div>

          <dl className="md:col-start-1 md:row-start-2">
            {params.map((p, i) => (
              <div
                key={p.abbr}
                className={clsx("grid grid-cols-[4.75rem_1fr] gap-4 py-5 md:grid-cols-[5.5rem_1fr]", i > 0 && "border-t border-white/10")}
              >
                <dt>
                  <span className="block text-[1.2rem] leading-tight font-medium tracking-[-0.02em] text-sky">{p.abbr}</span>
                  <span className="t-caption text-night-muted">{p.unit}</span>
                </dt>
                <dd>
                  <span className="block font-medium tracking-[-0.01em] text-star">{p.name}</span>
                  <span className="t-body mt-1 block text-[0.98rem] text-star-2">{p.body}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
