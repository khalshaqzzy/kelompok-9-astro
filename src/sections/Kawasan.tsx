"use client";

import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
import { Deco } from "@/components/Deco";
import { Img } from "@/components/Img";
import { Kicker } from "@/components/ui";
import { deco } from "@/data/assets";
import { coast, geo } from "@/data/geo";
import { lpm, sites } from "@/data/study";
import { fmt } from "@/lib/sky";

/* ---------- Peta lintang (garis pantai Natural Earth) ---------- */

// Jendela tampilan dalam unit peta (100 unit per derajat). Ponsel memotong lebih sempit agar label tetap terbaca.
const V = { x: 0, y: 60, w: geo.w, h: 460 };
const C = { x: 255, y: 120, w: 930, h: 360 };

const px = (lon: number) => (lon - geo.lon0) * geo.k;
const py = (lat: number) => (geo.lat0 - lat) * geo.k;
const pctX = (x: number, W = V) => `${(((x - W.x) / W.w) * 100).toFixed(3)}%`;
const pctY = (y: number, W = V) => `${(((y - W.y) / W.h) * 100).toFixed(3)}%`;
/** Posisi relatif jendela: nilai berbeda untuk ponsel dan desktop lewat variabel CSS. */
const win = (x?: number, y?: number) =>
  ({
    ...(x != null && { "--xm": pctX(x, C), "--xd": pctX(x, V) }),
    ...(y != null && { "--ym": pctY(y, C), "--yd": pctY(y, V) }),
  }) as CSSProperties;

const islands = [
  { name: "Jawa", lon: 111.1, lat: -7.35 },
  { name: "Bali", lon: 115.1, lat: -8.98 },
  { name: "Lombok", lon: 116.3, lat: -9.02 },
  { name: "Sumbawa", lon: 117.75, lat: -9.2 },
  { name: "Sumba", lon: 119.95, lat: -9.72 },
  { name: "Flores", lon: 121.05, lat: -9.06 },
];

function LatitudeMap() {
  const reduce = useReducedMotion();
  const rk = sites.rk;
  const ru = sites.ruteng;
  const a = { x: px(rk.lon), y: py(rk.lat) };
  const b = { x: px(ru.lon), y: py(ru.lat) };
  const ctrl = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 130 };
  const apex = {
    x: (a.x + 2 * ctrl.x + b.x) / 4,
    y: (a.y + 2 * ctrl.y + b.y) / 4,
  };
  const lat8 = py(-8);
  const lons = Array.from({ length: 13 }, (_, i) => 110 + i);

  return (
    <figure className="panel-night relative mt-10 overflow-hidden rounded-[24px] md:mt-14">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 pt-5 md:px-7 md:pt-6">
        <span className="t-small text-star-2">Satu garis lintang, dari Jawa ke Flores</span>
        <span className="flex items-center gap-3 t-caption text-star-2">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-sky" /> Ranu Kumbolo
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-moss" /> TWA Ruteng
          </span>
        </span>
      </figcaption>

      <div className="well-night relative mx-2 mt-4 overflow-hidden rounded-[18px] md:mx-3">
        {/* Jendela peta: rasio berbeda untuk ponsel dan desktop */}
        <div className="relative aspect-[930/360] md:aspect-[1400/460]">
          <div className="absolute top-[-16.667%] left-[-27.419%] h-[127.778%] w-[150.538%] md:inset-0 md:size-full">
            <svg viewBox={`${V.x} ${V.y} ${V.w} ${V.h}`} className="absolute inset-0 size-full" aria-hidden>
              <defs>
                <linearGradient id="land" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#1d4150" />
                  <stop offset="1" stopColor="#12303c" />
                </linearGradient>
                <radialGradient id="glow-sky">
                  <stop offset="0" stopColor="#7cc3dd" stopOpacity=".55" />
                  <stop offset="1" stopColor="#7cc3dd" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="glow-moss">
                  <stop offset="0" stopColor="#a9cc6c" stopOpacity=".55" />
                  <stop offset="1" stopColor="#a9cc6c" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="route" x1="0" x2="1">
                  <stop offset="0" stopColor="#7cc3dd" />
                  <stop offset="1" stopColor="#a9cc6c" />
                </linearGradient>
              </defs>
              {/* Meridian tiap derajat */}
              {lons.map((lon) => (
                <line
                  key={lon}
                  x1={px(lon)}
                  x2={px(lon)}
                  y1={V.y}
                  y2={V.y + V.h}
                  stroke="rgba(231,240,236,0.07)"
                  strokeDasharray={lon % 2 ? "2 6" : "0"}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <path d={coast} fill="url(#land)" stroke="rgba(124,195,221,0.4)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
              {/* Lintang 8° LS */}
              <line
                x1={V.x}
                x2={V.x + V.w}
                y1={lat8}
                y2={lat8}
                stroke="rgba(231,240,236,0.35)"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />
              {/* Rute antar kawasan */}
              <motion.path
                d={`M${a.x},${a.y} Q${ctrl.x},${ctrl.y} ${b.x},${b.y}`}
                fill="none"
                stroke="url(#route)"
                strokeWidth="1.6"
                strokeDasharray="1 7"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{
                  duration: 1.8,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.2,
                }}
              />
              {[
                { p: a, g: "glow-sky", c: "#7cc3dd" },
                { p: b, g: "glow-moss", c: "#a9cc6c" },
              ].map(({ p, g, c }) => (
                <g key={g}>
                  <circle cx={p.x} cy={p.y} r="38" fill={`url(#${g})`} />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="9"
                    fill="none"
                    stroke={c}
                    strokeWidth="1.5"
                    className="beacon"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle cx={p.x} cy={p.y} r="7" fill={c} stroke="#0a1a22" strokeWidth="3" />
                </g>
              ))}
            </svg>

            {/* Nama pulau */}
            {islands.map((i) => (
              <span
                key={i.name}
                className="absolute -translate-x-1/2 -translate-y-1/2 font-serif text-[0.8rem] text-star/45 italic md:text-[0.95rem]"
                style={{ left: pctX(px(i.lon)), top: pctY(py(i.lat)) }}
              >
                {i.name}
              </span>
            ))}

            {/* Jarak */}
            <span
              className="t-num absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-night/80 px-2.5 py-1 text-[0.72rem] font-medium text-star ring-1 ring-white/15 backdrop-blur md:text-[0.8rem]"
              style={{ left: pctX(apex.x), top: pctY(apex.y) }}
            >
              ± 830 km
            </span>

            {/* Label kawasan */}
            {[
              { s: rk, p: a, tone: "text-sky" },
              { s: ru, p: b, tone: "text-moss" },
            ].map(({ s, p, tone }) => (
              <span
                key={s.id}
                className="absolute hidden -translate-x-1/2 -translate-y-[calc(100%+18px)] rounded-xl bg-night/85 px-3 py-1.5 text-center whitespace-nowrap ring-1 ring-white/12 backdrop-blur md:block"
                style={{ left: pctX(p.x), top: pctY(p.y) }}
              >
                <span className="block text-[0.78rem] leading-tight font-medium tracking-[-0.01em] text-star md:text-[0.9rem]">
                  {s.name}
                </span>
                <span className={clsx("t-num block text-[0.68rem] leading-tight md:text-[0.75rem]", tone)}>
                  {s.elevation.toLocaleString("id-ID")} mdpl
                </span>
              </span>
            ))}
          </div>

          {/* Label 8° LS menempel di tepi kiri jendela */}
          <span
            className="absolute top-[var(--ym)] right-2 -translate-y-[calc(100%+3px)] text-[0.68rem] font-medium text-star/70 md:top-[var(--yd)] md:right-4 md:text-[0.75rem]"
            style={win(undefined, lat8)}
          >
            8° LS
          </span>
        </div>
      </div>

      {/* Bujur */}
      <div className="relative mx-2 h-9 md:mx-3">
        {lons.map((lon) => {
          const xm = (px(lon) - C.x) / C.w;
          const show = lon % 2 === 0;
          return (
            show && (
              <span
                key={lon}
                className={clsx(
                  "t-num absolute top-2.5 left-[var(--xm)] -translate-x-1/2 text-[0.68rem] text-night-muted md:left-[var(--xd)] md:text-[0.72rem]",
                  (xm < 0.04 || xm > 0.96) && "max-md:hidden",
                )}
                style={win(px(lon))}
              >
                {lon}° BT
              </span>
            )
          );
        })}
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
              Ranu Kumbolo menjadi kawasan utama. TWA Ruteng di Flores menjadi pembanding, dinilai dengan parameter dan matriks yang sama.
            </p>
          </div>
        </div>

        <LatitudeMap />

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {list.map(({ s, sqm, sqmNote, bortle }, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.8,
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
