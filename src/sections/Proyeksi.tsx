"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { StarField } from "@/components/StarField";
import { Disclosure, Kicker, spring } from "@/components/ui";
import { bortleFromSqm, crossoverYear, fmt, nelmFromSqm, skyAt } from "@/lib/sky";

const MIN = 2012;
const MAX = 2045;
const marks = [
  { year: 2012, label: "Data awal" },
  { year: 2025, label: "Data terakhir" },
  { year: 2035, label: "R ≈ 1" },
  { year: 2045, label: "" },
];

function Hills() {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[34%] w-full" aria-hidden>
      <path d="M0 150 C 140 90, 260 80, 380 130 S 560 210, 640 190 S 820 90, 940 110 S 1120 170, 1200 140 V260 H0Z" fill="#0b1c22" />
      <path d="M0 200 C 180 150, 320 170, 460 200 S 700 240, 820 220 S 1040 170, 1200 190 V260 H0Z" fill="#071318" />
      <path d="M0 236 C 300 226, 900 226, 1200 236 V260 H0Z" fill="#050e12" />
    </svg>
  );
}

export function Proyeksi() {
  const [year, setYear] = useState(2025);
  const [playing, setPlaying] = useState(false);
  const raf = useRef(0);
  const s = skyAt(year);
  const cross = crossoverYear();
  const over = s.ratio >= 1;
  const glow = Math.min(1, 0.12 + s.ratio * 0.38);
  const L = nelmFromSqm(s.sqm) - (s.ratio - 0.6) * 0.35;

  useEffect(() => {
    if (!playing) return;
    let y = year >= MAX ? MIN : year;
    let last = performance.now();
    const tick = (t: number) => {
      if (t - last > 140) {
        last = t;
        y += 1;
        setYear(y);
        if (y >= MAX) {
          setPlaying(false);
          return;
        }
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const pct = ((year - MIN) / (MAX - MIN)) * 100;

  return (
    <section id="proyeksi" data-section="proyeksi" data-theme="night" className="night relative overflow-hidden bg-night text-star">
      <div className="relative min-h-[100svh]">
        <div className="absolute inset-0">
          <StarField limitingMag={L} glow={glow} milkyWay={1} count={2600} seed={21} />
          <Hills />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-lamp/40 via-lamp/10 to-transparent mix-blend-screen"
            animate={{ opacity: Math.min(1, s.ratio * 0.55) }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-night to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-night to-transparent" />
        </div>

        <div className="wrap relative flex min-h-[100svh] flex-col justify-between py-24 md:py-32">
          <div className="max-w-xl">
            <Kicker>Proyeksi Ranu Kumbolo</Kicker>
            <h2 className="t-h2">Satu dekade lagi, cahaya kota bisa mengalahkan langit alami.</h2>
            <p className="t-lead mt-5 text-star-2">
              Jika pertambahan +4,92% per tahun terus berlanjut, cahaya buatan di zenit akan menyamai kecerlangan langit alami sekitar tahun {Math.round(cross)}. Geser tahunnya.
            </p>
          </div>

          <div className="panel-night mt-16 rounded-[28px] p-5 md:max-w-2xl md:p-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="t-small text-night-muted">{s.measured ? "Data Light Pollution Map" : "Proyeksi laju konstan"}</p>
                <p className="t-display t-num text-[4.5rem] leading-none md:text-[5.5rem]">{year}</p>
              </div>
              <button
                onClick={() => setPlaying((p) => !p)}
                className="mb-2 inline-flex h-11 items-center gap-2 rounded-full bg-star px-4 text-[0.9rem] font-medium text-night transition-transform active:scale-95"
                aria-label={playing ? "Jeda" : "Putar dari 2012 sampai 2045"}
              >
                <span className="relative grid size-4 place-items-center">
                  {playing ? (
                    <span className="flex gap-[3px]">
                      <span className="h-3.5 w-[3px] rounded bg-night" />
                      <span className="h-3.5 w-[3px] rounded bg-night" />
                    </span>
                  ) : (
                    <svg viewBox="0 0 12 12" className="size-3.5 translate-x-px">
                      <path d="M2 1.2v9.6c0 .5.5.8.9.5l7.6-4.8c.4-.3.4-.8 0-1.1L2.9.7C2.5.4 2 .7 2 1.2Z" fill="currentColor" />
                    </svg>
                  )}
                </span>
                {playing ? "Jeda" : "Putar"}
              </button>
            </div>

            <div className="relative mt-5">
              <input
                type="range"
                min={MIN}
                max={MAX}
                step={1}
                value={year}
                onChange={(e) => {
                  setPlaying(false);
                  setYear(+e.target.value);
                }}
                aria-label="Tahun"
                aria-valuetext={`${year}, SQM ${fmt(s.sqm)}`}
                className="range relative z-10"
                style={{
                  ["--track" as string]: `linear-gradient(90deg, var(--color-sky) 0%, var(--color-sky) ${((2025 - MIN) / (MAX - MIN)) * 100}%, var(--color-lamp) ${((2025 - MIN) / (MAX - MIN)) * 100}%, var(--color-lamp) 100%)`,
                  ["--thumb" as string]: over ? "var(--color-lamp)" : "#e7f0ec",
                }}
              />
              <div className="pointer-events-none absolute inset-x-[14px] top-[30px] h-5">
                {marks.map((m) => (
                  <span key={m.year} className="absolute -translate-x-1/2 text-center" style={{ left: `${((m.year - MIN) / (MAX - MIN)) * 100}%` }}>
                    <span className="t-num block text-[0.68rem] text-night-muted">{m.year}</span>
                  </span>
                ))}
              </div>
              <span className="sr-only">{pct}</span>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-2">
              <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/[0.06]">
                <dt className="t-small text-night-muted">SQM</dt>
                <dd className="t-num mt-1 text-[1.35rem] font-medium tracking-[-0.02em]">{fmt(s.sqm, 2)}</dd>
              </div>
              <div className={clsx("rounded-2xl p-3 ring-1 transition-colors", over ? "bg-lamp/15 ring-lamp/30" : "bg-white/[0.04] ring-white/[0.06]")}>
                <dt className="t-small text-night-muted">Rasio R</dt>
                <dd className={clsx("t-num mt-1 text-[1.35rem] font-medium tracking-[-0.02em]", over && "text-lamp")}>{fmt(s.ratio, 2)}</dd>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-3 ring-1 ring-white/[0.06]">
                <dt className="t-small text-night-muted">Bortle</dt>
                <dd className="t-num mt-1 text-[1.35rem] font-medium tracking-[-0.02em]">{bortleFromSqm(s.sqm)}</dd>
              </div>
            </dl>

            <div className="relative mt-4 h-12 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={over ? "over" : "under"}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={spring}
                  className={clsx("t-small absolute inset-0", over ? "text-lamp" : "text-star-2")}
                >
                  {over
                    ? "Cahaya buatan sudah lebih terang daripada langit alami di atas Ranu Kumbolo."
                    : `Langit alami masih lebih terang daripada cahaya buatan, tetapi selisihnya ${s.ratio > 0.6 ? "terus menyempit" : "mulai menyempit"}.`}
                </motion.p>
              </AnimatePresence>
            </div>

            <Disclosure title="Asumsi perhitungan">
              <p className="t-body text-[0.95rem] text-star-2">
                Laju konstan +4,92% per tahun, B<sub>alami</sub> = 0,171 mcd/m², dan m = −2,5 log₁₀(B<sub>total</sub> / 108.000 cd/m²). Hasilnya SQM ≈ 21,24 pada 2035 (R ≈ 1,02) dan ≈ 20,94 pada 2045 (R ≈ 1,65). Langit di layar adalah simulasi ilustratif. Tren ini sejalan dengan data global: permukaan Bumi yang diterangi bertambah sekitar 2,2% per tahun (Kyba dkk., 2017).
              </p>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  );
}
