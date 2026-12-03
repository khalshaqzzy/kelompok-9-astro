"use client";

import { motion } from "motion/react";
import { Img } from "@/components/Img";
import { Kicker } from "@/components/ui";
import { sites } from "@/data/study";
import { fmt } from "@/lib/sky";

const LON_MIN = 110;
const LON_MAX = 123;
const pct = (lon: number) => ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * 100;

function Latitude() {
  const rk = sites.rk;
  const ru = sites.ruteng;
  return (
    <figure className="panel-night relative mt-10 overflow-hidden rounded-[28px] px-5 pt-6 pb-5 md:px-8">
      <figcaption className="t-small flex items-baseline justify-between gap-4 text-night-muted">
        <span>Lintang 8° LS, dari Jawa ke Flores</span>
        <span className="t-num">± 830 km</span>
      </figcaption>
      <div className="relative mt-12 mb-10 h-px bg-white/15">
        {Array.from({ length: LON_MAX - LON_MIN + 1 }, (_, i) => LON_MIN + i).map((lon) => (
          <span key={lon} className="absolute top-0 h-2 w-px -translate-y-1/2 bg-white/20" style={{ left: `${pct(lon)}%` }}>
            {lon % 2 === 0 && (
              <span className="t-num absolute top-3 left-1/2 -translate-x-1/2 text-[0.68rem] text-night-muted/70">{lon}°</span>
            )}
          </span>
        ))}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-px h-[3px] origin-left rounded-full bg-gradient-to-r from-sky to-moss"
          style={{ left: `${pct(rk.lon)}%`, width: `${pct(ru.lon) - pct(rk.lon)}%` }}
        />
        {[rk, ru].map((s, i) => (
          <span key={s.id} className="absolute top-0 -translate-x-1/2 -translate-y-1/2" style={{ left: `${pct(s.lon)}%` }}>
            <span className={`relative block size-3.5 rounded-full ring-4 ring-night ${i === 0 ? "bg-sky" : "bg-moss"}`}>
              <span className={`absolute inset-0 animate-ping rounded-full opacity-40 ${i === 0 ? "bg-sky" : "bg-moss"}`} />
            </span>
            <span className={`absolute bottom-6 whitespace-nowrap text-[0.85rem] font-medium tracking-[-0.01em] text-star ${i === 0 ? "left-0 -translate-x-2" : "right-0 translate-x-2"}`}>
              {s.name}
            </span>
          </span>
        ))}
      </div>
    </figure>
  );
}

export function Kawasan() {
  const list = [sites.rk, sites.ruteng];
  return (
    <section id="kawasan" data-section="kawasan" data-theme="night" className="night relative bg-night py-24 text-star md:py-36">
      <div className="wrap">
        <div className="max-w-2xl">
          <Kicker>Lokasi studi</Kicker>
          <h2 className="t-h2">Dua kawasan di garis lintang yang sama.</h2>
          <p className="t-lead mt-5 text-star-2">
            Ranu Kumbolo menjadi kawasan utama. TWA Ruteng di Flores menjadi pembanding, dinilai dengan parameter dan matriks yang sama.
          </p>
        </div>

        <Latitude />

        <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
          {list.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="panel-night group overflow-hidden rounded-[28px]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-night-3">
                <Img
                  src={s.image}
                  alt={s.name}
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
                <span
                  className={`absolute top-4 left-4 rounded-full px-3 py-1.5 text-[0.8rem] font-medium backdrop-blur-md ${
                    i === 0 ? "bg-sky/90 text-night" : "bg-night/55 text-star ring-1 ring-white/20"
                  }`}
                >
                  {s.role}
                </span>
                <div className="absolute inset-x-5 bottom-4">
                  <h3 className="text-[1.75rem] leading-none font-medium tracking-[-0.03em]">{s.name}</h3>
                  <p className="t-small mt-1.5 text-star-2">{s.region}</p>
                </div>
              </div>
              <div className="p-5 md:p-6">
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="t-small text-night-muted">Elevasi titik sampel</dt>
                    <dd className="t-num mt-1 text-[1.35rem] font-medium tracking-[-0.02em]">
                      {s.elevation.toLocaleString("id-ID")} <span className="text-[0.9rem] text-star-2">mdpl</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="t-small text-night-muted">Koordinat</dt>
                    <dd className="t-num mt-1 text-[0.95rem] leading-snug text-star-2">
                      {fmt(Math.abs(s.lat), 5)}° LS
                      <br />
                      {fmt(s.lon, 5)}° BT
                    </dd>
                  </div>
                </dl>
                <p className="t-body mt-4 text-[0.98rem] text-star-2">{s.note}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
