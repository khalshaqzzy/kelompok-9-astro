"use client";

import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { Crossfade, usePreload } from "@/components/Crossfade";
import { proyeksiSrc } from "@/data/assets";
import { Disclosure, Kicker } from "@/components/ui";
import { bortleFromSqm, crossoverYear, fmt, skyAt } from "@/lib/sky";

const MIN = 2012;
const MAX = 2045;
const marks = [{ year: 2012 }, { year: 2025 }, { year: 2035 }, { year: 2045 }];

export function Proyeksi() {
  const [year, setYear] = useState(2025);
  const [playing, setPlaying] = useState(false);
  const raf = useRef(0);
  const s = skyAt(year);
  const cross = crossoverYear();
  const over = s.ratio >= 1;
  const src = proyeksiSrc(year);
  usePreload([year - 2, year - 1, year + 1, year + 2].filter((y) => y >= MIN && y <= MAX).map(proyeksiSrc));

  useEffect(() => {
    if (!playing) return;
    let y = year >= MAX ? MIN : year;
    let last = performance.now();
    const tick = (t: number) => {
      if (t - last > 280) {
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

  return (
    <section id="proyeksi" data-section="proyeksi" data-theme="night" className="night relative overflow-hidden bg-night text-star">
      <div className="relative min-h-[100svh]">
        <div className="absolute inset-0">
          <Crossfade
            src={src}
            alt={`Simulasi langit Ranu Kumbolo tahun ${year}`}
            className="absolute inset-0"
            duration={playing ? 480 : 750}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night/70 via-night/20 to-transparent max-md:bg-gradient-to-b max-md:from-night/60 max-md:via-night/10 max-md:to-night/70" />
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-night-deep to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-night to-transparent" />
        </div>

        <div className="wrap relative flex min-h-[100svh] flex-col justify-between py-24 md:py-32">
          <div className="max-w-xl">
            <Kicker>Proyeksi Ranu Kumbolo</Kicker>
            <h2 className="t-h2">Satu dekade lagi, cahaya kota bisa mengalahkan langit alami.</h2>
            <p className="t-lead mt-5 text-star-2">
              Jika laju +4,92% per tahun berlanjut, cahaya buatan di zenit akan menyamai langit alami sekitar tahun {Math.round(cross)}.
            </p>
          </div>

          {/* Slim control bar pinned to the bottom so the sky stays visible */}
          <div className="mt-16 w-full rounded-[22px] bg-night/45 p-4 ring-1 ring-white/10 backdrop-blur-md backdrop-saturate-150 md:max-w-4xl md:p-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:flex-nowrap">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPlaying((p) => !p)}
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-star text-night transition-transform active:scale-95"
                  aria-label={playing ? "Jeda" : "Putar dari 2012 sampai 2045"}
                >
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
                </button>
                <div className="leading-none">
                  <p className="t-display t-num text-[2.4rem] leading-none md:text-[2.8rem]">{year}</p>
                  <p className="t-caption mt-1 text-night-muted">{s.measured ? "Data satelit" : "Proyeksi"}</p>
                </div>
              </div>

              <dl className="ml-auto flex items-baseline gap-4 md:order-last md:ml-0">
                <div>
                  <dt className="t-caption text-night-muted">SQM</dt>
                  <dd className="t-num text-[1.05rem] font-medium tracking-[-0.02em]">{fmt(s.sqm, 2)}</dd>
                </div>
                <div>
                  <dt className="t-caption text-night-muted">Rasio R</dt>
                  <dd className={clsx("t-num text-[1.05rem] font-medium tracking-[-0.02em] transition-colors", over && "text-lamp")}>{fmt(s.ratio, 2)}</dd>
                </div>
                <div>
                  <dt className="t-caption text-night-muted">Bortle</dt>
                  <dd className="t-num text-[1.05rem] font-medium tracking-[-0.02em]">{bortleFromSqm(s.sqm)}</dd>
                </div>
              </dl>

              <div className="relative w-full pb-2 md:min-w-0 md:flex-1">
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
                  className="range relative z-10 block"
                  style={{
                    ["--track" as string]: `linear-gradient(90deg, var(--color-sky) 0%, var(--color-sky) ${((2025 - MIN) / (MAX - MIN)) * 100}%, var(--color-lamp) ${((2025 - MIN) / (MAX - MIN)) * 100}%, var(--color-lamp) 100%)`,
                    ["--thumb" as string]: over ? "var(--color-lamp)" : "#e7f0ec",
                  }}
                />
                <div className="pointer-events-none absolute inset-x-[14px] top-[36px] h-4">
                  {marks.map((m) => (
                    <span
                      key={m.year}
                      className="t-num absolute -translate-x-1/2 text-[0.68rem] text-night-muted"
                      style={{ left: `${((m.year - MIN) / (MAX - MIN)) * 100}%` }}
                    >
                      {m.year}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap relative pb-20 md:pb-28">
        <div className="max-w-2xl">
          <Disclosure title="Asumsi perhitungan">
            <p className="t-body text-[0.95rem] text-star-2">
              Dengan laju konstan +4,92% per tahun dan latar alami 0,171 mcd/m², didapat SQM ≈ 21,24 pada 2035 (R ≈ 1,02) dan ≈ 20,94 pada
              2045 (R ≈ 1,65). Secara global, luas permukaan Bumi yang diterangi juga naik sekitar 2,2% per tahun.
            </p>
          </Disclosure>
        </div>
      </div>
    </section>
  );
}
