"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { Deco } from "@/components/Deco";
import { Img } from "@/components/Img";
import { Kicker } from "@/components/ui";
import { deco } from "@/data/assets";
import { lpm, sites } from "@/data/study";
import { fmt } from "@/lib/sky";

/* ---------- Plat Ranu Kumbolo (dekoratif) ---------- */

function Plate() {
  return (
    <figure className="relative -mx-[var(--gutter)] mt-6 md:-mx-16 md:mt-8 lg:-mx-28">
      <div
        className="relative aspect-square overflow-hidden md:aspect-[7/3]"
        style={{
          // Tepi bingkai gambar larut ke latar yang menggelap, tanpa garis kotak.
          maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, black 72%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, black 72%, transparent 100%)",
        }}
      >
        <Img
          src={deco.plate}
          srcMobile={deco.plateM}
          alt="Lukisan peta Ranu Kumbolo di malam hari, dikelilingi perbukitan dengan Mahameru di kejauhan"
          className="absolute inset-0 size-full scale-[1.12] object-cover"
        />
      </div>
    </figure>
  );
}

/* ---------- Kartu kawasan ---------- */

export function Kawasan() {
  const list = [
    {
      s: sites.rk,
      sqm: fmt(lpm.rk.sqm, 2),
      sqmNote: "2025",
      bortle: lpm.rk.bortle,
    },
    {
      s: sites.ruteng,
      sqm: fmt(lpm.ruteng.sqm, 2),
      sqmNote: "2012",
      bortle: lpm.ruteng.bortle,
    },
  ];
  return (
    <section
      id="kawasan"
      data-section="kawasan"
      data-theme="night"
      className="night relative overflow-hidden pt-24 pb-24 text-star md:pt-36 md:pb-36"
    >
      <Deco
        src={deco.grid}
        className="inset-x-0 top-0 h-[460px] md:h-[620px]"
        imgClassName="object-cover object-top"
        opacity={0.5}
        blend="screen"
        style={{
          maskImage: "linear-gradient(to bottom, black 30%, transparent)",
        }}
      />
      <Deco
        src={deco.fernL}
        className="bottom-0 -left-16 hidden w-[240px] md:block xl:w-[280px]"
        imgClassName="object-bottom"
        opacity={0.6}
      />

      <div className="wrap relative">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <Kicker>Lokasi studi</Kicker>
            <h2 className="t-h2">Dua kawasan di garis lintang yang sama.</h2>
            <p className="t-lead mt-5 text-star-2">
              Ranu Kumbolo adalah lokasi utama studi ini, dengan TWA Ruteng di Flores sebagai pembanding.
            </p>
          </div>
        </div>

        <Plate />

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {list.map(({ s, sqm, sqmNote, bortle }, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 1.04,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.08,
              }}
              className="panel-night group flex flex-col overflow-hidden rounded-[24px] p-2"
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-[18px] bg-night-3">
                <Img
                  src={s.image}
                  alt={s.name}
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/15 to-transparent" />
                <span
                  className={clsx(
                    "absolute top-3 left-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.78rem] font-medium backdrop-blur-md",
                    i === 0 ? "bg-sky/90 text-night" : "bg-night/60 text-star ring-1 ring-white/20",
                  )}
                >
                  <span className={clsx("size-1.5 rounded-full", i === 0 ? "bg-night" : "bg-moss")} />
                  {s.role}
                </span>
                <div className="absolute inset-x-4 bottom-4 md:inset-x-5">
                  <h3 className="text-[1.85rem] leading-none font-medium tracking-[-0.035em] md:text-[2.1rem]">{s.name}</h3>
                  <p className="t-small mt-2 text-star-2">{s.region}</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-3 pt-4 pb-3 md:px-4">
                <dl className="strip-night grid-cols-3">
                  {[
                    ["Elevasi", s.elevation.toLocaleString("id-ID"), "mdpl"],
                    ["SQM zenit", sqm, sqmNote],
                    ["Bortle", bortle, "kelas"],
                  ].map(([k, v, u]) => (
                    <div key={k} className="min-w-0">
                      <dt className="t-caption truncate text-night-muted">{k}</dt>
                      <dd className="t-num mt-1 text-[1.2rem] leading-none font-medium tracking-[-0.02em] whitespace-nowrap md:text-[1.35rem]">
                        {v}
                        <span className="ml-1 text-[0.72rem] font-normal tracking-normal text-star-2">{u}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="t-body mt-4 flex-1 text-[0.98rem] text-star-2">{s.note}</p>
                <p className="t-num t-caption mt-4 flex items-center gap-1.5 text-night-muted">
                  <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" aria-hidden>
                    <path
                      d="M8 14.5s4.5-4.2 4.5-7.6a4.5 4.5 0 1 0-9 0c0 3.4 4.5 7.6 4.5 7.6Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                    />
                    <circle cx="8" cy="6.9" r="1.6" fill="currentColor" />
                  </svg>
                  {fmt(Math.abs(s.lat), 5)}° LS, {fmt(s.lon, 5)}° BT
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
