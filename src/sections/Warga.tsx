"use client";

import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { sm } from "@/components/Crossfade";
import { Deco } from "@/components/Deco";
import { Img } from "@/components/Img";
import { Kicker } from "@/components/ui";
import { deco } from "@/data/assets";
import { gan } from "@/data/study";
import { fmt } from "@/lib/sky";

/* ---------- Radar ---------- */

function Radar({ kind }: { kind: "rk" | "ruteng" }) {
  const size = 280;
  const c = size / 2;
  const isRk = kind === "rk";
  // Skala mengikuti peta latar: setengah lebar gambar = 55 km (Bromo) atau 200 km (Ruteng).
  const halfKm = isRk ? 55 : 200;
  const r = (km: number) => (km / halfKm) * c;
  const map = isRk ? "/images/gen/peta/radar-bromo.webp" : "/images/gen/peta/radar-ruteng.webp";
  const rings = isRk ? [25, 50] : [50, 100, 150];
  const tint = isRk ? "#7cc3dd" : "#a9cc6c";

  return (
    <div className="relative aspect-square w-full">
      <div className="absolute inset-0 overflow-hidden rounded-full bg-night-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/12">
        <Img
          src={map}
          srcMobile={sm(map)}
          alt=""
          className="absolute inset-0 size-full object-cover brightness-[1.45] contrast-[1.05] saturate-[1.1]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_55%,rgba(6,17,23,0.8)_100%)]" />
      </div>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="relative w-full"
        role="img"
        aria-label={
          isRk ? "Sebaran 13 observasi Globe at Night dalam radius 50 km dari Bromo" : "Tidak ada observasi dalam radius 150 km dari Ruteng"
        }
      >
        <defs>
          <radialGradient id={`rg-${kind}`}>
            <stop offset="0" stopColor={tint} stopOpacity=".12" />
            <stop offset="1" stopColor={tint} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`sw-${kind}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={tint} stopOpacity="0" />
            <stop offset="1" stopColor={tint} stopOpacity=".28" />
          </linearGradient>
        </defs>
        <circle cx={c} cy={c} r={c - 1} fill={`url(#rg-${kind})`} />
        {rings.map((km) => (
          <g key={km}>
            <circle
              cx={c}
              cy={c}
              r={r(km)}
              fill="none"
              stroke="rgba(231,240,236,0.18)"
              strokeDasharray={km === 150 && !isRk ? "0" : "3 4"}
            />
            <text
              x={c + 4}
              y={c - r(km) + 13}
              className="t-num fill-star-2 text-[10px] [paint-order:stroke] [stroke:rgba(6,17,23,0.85)] [stroke-width:3px]"
            >
              {km} km
            </text>
          </g>
        ))}
        {!isRk && <circle cx={c} cy={c} r={r(150)} fill="rgba(169,204,108,0.05)" stroke="rgba(169,204,108,0.55)" />}
        {/* Sapuan: diputar di sekitar pusat viewBox */}
        <g className="radar-sweep" style={{ transformOrigin: `${c}px ${c}px` }}>
          <path
            d={`M${c},${c} L${c},1 A${c - 1},${c - 1} 0 0,1 ${c + (c - 1) * Math.sin(0.55)},${c - (c - 1) * Math.cos(0.55)} Z`}
            fill={`url(#sw-${kind})`}
          />
          <line x1={c} y1={c} x2={c + (c - 1) * Math.sin(0.55)} y2={c - (c - 1) * Math.cos(0.55)} stroke={tint} strokeOpacity=".5" />
        </g>
        <circle cx={c} cy={c} r="9" fill="none" stroke={tint} strokeWidth="1.5" className="beacon" />
        <circle cx={c} cy={c} r="4.5" fill={tint} stroke="#061117" strokeWidth="2" />
        <text
          x={c}
          y={c + 20}
          textAnchor="middle"
          className="fill-star text-[11px] font-medium [paint-order:stroke] [stroke:rgba(6,17,23,0.85)] [stroke-width:3px]"
        >
          {isRk ? "Bromo" : "Ruteng"}
        </text>
        {isRk &&
          gan.rk.points.map((p, i) => {
            const a = (p.angle * Math.PI) / 180;
            const px = c + Math.sin(a) * r(p.km);
            const py = c - Math.cos(a) * r(p.km);
            const zero = p.lm === 0;
            return (
              <motion.g
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.3 + i * 0.06,
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                }}
                style={{
                  originX: "50%",
                  originY: "50%",
                  transformBox: "fill-box",
                }}
              >
                {zero ? (
                  <circle cx={px} cy={py} r="4" fill="none" stroke="rgba(231,240,236,0.5)" strokeDasharray="1.5 1.5" />
                ) : (
                  <>
                    <circle cx={px} cy={py} r={3 + p.lm * 1.1} fill="#e7f0ec" fillOpacity={0.12 + p.lm * 0.12} />
                    <circle cx={px} cy={py} r="2.6" fill="#e7f0ec" />
                    <text
                      x={px + 7}
                      y={py + 4}
                      className="t-num fill-star text-[10.5px] font-medium [paint-order:stroke] [stroke:rgba(6,17,23,0.85)] [stroke-width:3px]"
                    >
                      {p.lm}
                    </text>
                  </>
                )}
              </motion.g>
            );
          })}
        {!isRk && (
          <g>
            <line x1={c} y1={c} x2={c + r(173)} y2={c} stroke="rgba(231,240,236,0.3)" strokeDasharray="2 3" />
            <circle cx={c + r(173)} cy={c} r="3.2" fill="#e7f0ec" />
            <text
              x={c + r(173) - 4}
              y={c - 8}
              textAnchor="end"
              className="fill-star text-[10px] [paint-order:stroke] [stroke:rgba(6,17,23,0.85)] [stroke-width:3px]"
            >
              Magepanda, 173 km
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/* ---------- Kesenjangan magnitudo ---------- */

const MAX_M = 8;
const at = (m: number) => `${(m / MAX_M) * 100}%`;

function MagnitudeGap() {
  const reduce = useReducedMotion();
  const warga = [gan.rk.r50.mean, gan.rk.r25.mean]; // 2,67–3,33
  const model = [6.1, 6.5];
  const bar = (from: number, to: number, cls: string, delay: number) => (
    <motion.span
      className={clsx("absolute inset-y-0 rounded-full", cls)}
      style={{
        left: at(from),
        width: `${((to - from) / MAX_M) * 100}%`,
        originX: 0,
      }}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
    />
  );

  return (
    <div className="panel-night relative mt-5 overflow-hidden rounded-[24px] p-5 md:p-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:items-center md:gap-12">
        <div>
          <p className="t-small text-star-2">Kesenjangan magnitudo</p>
          <p className="mt-2 text-[1.6rem] leading-[1.1] font-medium tracking-[-0.03em] md:text-[2rem]">
            Selisih sekitar <span className="text-lamp">3 magnitudo</span>.
          </p>
          <p className="t-body mt-3 text-[0.98rem] text-star-2">
            Warga di sekitar Bromo rata-rata hanya melihat bintang sampai magnitudo {fmt(warga[0], 1)}–{fmt(warga[1], 1)}. Langit Bortle 4
            seharusnya memperlihatkan bintang hingga {gan.rk.expectedNelm}.
          </p>
        </div>

        <div className="relative pt-2 pb-1">
          {/* Bintang contoh: makin besar magnitudo, makin redup */}
          <div className="relative h-9" aria-hidden>
            {Array.from({ length: 7 }, (_, i) => i + 1).map((m) => {
              const s = 15 - m * 1.6;
              const seenByWarga = m <= warga[1];
              const seenByModel = m <= model[1];
              return (
                <span
                  key={m}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    left: at(m),
                    width: s,
                    height: s,
                    background: seenByWarga ? "#f6e7c8" : seenByModel ? "#e7f0ec" : "rgba(231,240,236,0.25)",
                    opacity: seenByWarga ? 1 : seenByModel ? 0.55 : 0.4,
                    boxShadow: seenByWarga ? "0 0 14px rgba(246,231,200,0.7)" : seenByModel ? "0 0 8px rgba(231,240,236,0.35)" : "none",
                  }}
                />
              );
            })}
          </div>

          {/* Sumbu */}
          <div className="relative mt-2 h-px bg-white/15">
            {Array.from({ length: MAX_M + 1 }, (_, m) => (
              <span key={m} className="absolute top-0 h-2 w-px -translate-y-1/2 bg-white/25" style={{ left: at(m) }}>
                <span className="t-num absolute top-2.5 left-1/2 -translate-x-1/2 t-caption text-night-muted">{m}</span>
              </span>
            ))}
          </div>
          <p className="t-caption mt-7 flex justify-between text-night-muted">
            <span>Lebih terang</span>
            <span>Lebih redup</span>
          </p>

          {/* Rentang */}
          <div className="mt-5 space-y-4">
            <div>
              <p className="t-caption mb-1.5 flex items-center gap-2 text-star-2">
                <span className="size-2 rounded-full bg-lamp" /> Laporan warga, radius 25–50 km
              </p>
              <div className="relative h-2.5 rounded-full bg-white/[0.05]">{bar(warga[0], warga[1], "bg-lamp", 0.1)}</div>
            </div>
            <div>
              <p className="t-caption mb-1.5 flex items-center gap-2 text-star-2">
                <span className="size-2 rounded-full bg-sky" /> Seharusnya untuk Bortle 4
              </p>
              <div className="relative h-2.5 rounded-full bg-white/[0.05]">{bar(model[0], model[1], "bg-sky", 0.3)}</div>
            </div>
          </div>

          {/* Kurung selisih */}
          <div className="relative mt-3 h-8" aria-hidden>
            <motion.span
              className="absolute top-0 h-3 rounded-b-md border-x border-b border-dashed border-lamp/70"
              style={{
                left: at(warga[1]),
                width: `${((model[0] - warga[1]) / MAX_M) * 100}%`,
              }}
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            />
            <span
              className="t-num absolute top-4 -translate-x-1/2 t-caption font-medium whitespace-nowrap text-lamp"
              style={{ left: at((warga[1] + model[0]) / 2) }}
            >
              {gan.rk.gap}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Kartu radar ---------- */

function RadarCard({
  kind,
  place,
  count,
  title,
  children,
  stats,
  foot,
}: {
  kind: "rk" | "ruteng";
  place: string;
  count: string;
  title: string;
  children: ReactNode;
  stats: [string, string, string][];
  foot?: ReactNode;
}) {
  return (
    <article className="panel-night flex flex-col rounded-[24px] p-2">
      <div className="well-night relative overflow-hidden rounded-[18px] px-4 pt-4 pb-6">
        <Deco src={deco.blot} className="inset-[-8%]" opacity={0.3} blend="screen" />
        <div className="relative flex items-center justify-between">
          <p className="t-small font-medium text-star">{place}</p>
          <span
            className={clsx(
              "t-num rounded-full px-2.5 py-1 t-caption font-medium",
              kind === "rk" ? "bg-sky/15 text-sky ring-1 ring-sky/30" : "bg-moss/15 text-moss ring-1 ring-moss/30",
            )}
          >
            {count}
          </span>
        </div>
        <div className="relative mx-auto mt-3 w-full max-w-[300px]">
          <Radar kind={kind} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3 md:px-4">
        <h3 className="text-[1.45rem] leading-[1.12] font-medium tracking-[-0.03em] md:text-[1.65rem]">{title}</h3>
        <div className="t-body mt-3 text-[0.98rem] text-star-2">{children}</div>
        <div className="mt-auto pt-5">
          <dl className="strip-night grid-cols-2">
            {stats.map(([k, v, u]) => (
              <div key={k} className="min-w-0">
                <dt className="t-caption text-night-muted">{k}</dt>
                <dd className="t-num mt-1 text-[1.3rem] leading-none font-medium tracking-[-0.02em]">
                  {v}
                  <span className="ml-1.5 text-[0.75rem] font-normal tracking-normal text-star-2">{u}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        {foot}
      </div>
    </article>
  );
}

/* ---------- Alasan ---------- */

const icons: ReactNode[] = [
  // Lokasi berbeda: gunung dan penanda
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 20.5 9 10l3.5 5.5L15 12l6.5 8.5Z" />
    <path d="M17.5 8.2s2.8-2.6 2.8-4.7a2.8 2.8 0 1 0-5.6 0c0 2.1 2.8 4.7 2.8 4.7Z" />
    <circle cx="17.5" cy="3.6" r=".6" fill="currentColor" />
  </svg>,
  // Tidak linear: kurva
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3v18h18" />
    <path d="M6 17c3 0 4-9 7-9s3.5 4 7-5" />
    <path d="M6 17 20 7" strokeDasharray="1.5 2.5" opacity=".6" />
  </svg>,
  // Kondisi: Bulan dan awan
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 3.5a6 6 0 1 0 6 8 5 5 0 0 1-6-8Z" />
    <path d="M6.5 20.5h9a3 3 0 0 0 0-6 4.5 4.5 0 0 0-8.6 1.2A2.4 2.4 0 0 0 6.5 20.5Z" />
  </svg>,
  // Sampel kecil: titik-titik
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    {[5, 12, 19].flatMap((y, r) =>
      [5, 12, 19].map((x, c) => (
        <circle key={`${r}${c}`} cx={x} cy={y} r="2" fill={r * 3 + c < 3 ? "currentColor" : "none"} opacity={r * 3 + c < 3 ? 1 : 0.5} />
      )),
    )}
  </svg>,
];

export function Warga() {
  return (
    <section id="warga" data-section="warga" data-theme="night" className="night relative overflow-hidden pb-24 text-star md:pb-40">
      <Deco src={deco.scorpius} className="top-[-20px] right-[-40px] hidden w-[420px] md:block" opacity={0.3} blend="screen" />
      <Deco
        src={deco.fernR}
        className="-right-12 bottom-0 hidden w-[220px] md:block xl:w-[260px]"
        imgClassName="object-bottom"
        opacity={0.55}
      />

      <div className="wrap relative">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16">
          <div className="max-w-2xl">
            <Kicker>Sains warga Globe at Night, 2020–2025</Kicker>
            <h2 className="t-h2">Apa yang dilihat mata warga?</h2>
            <p className="t-lead mt-5 text-star-2">
              Pengamat membandingkan rasi bintang di langit dengan peta bintang bermagnitudo 1 sampai 7, lalu melaporkan bintang paling
              redup yang masih terlihat.
            </p>
          </div>
          <dl className="strip-night grid-cols-2 md:min-w-[340px]">
            <div>
              <dt className="t-caption text-night-muted">Laporan di seluruh dunia</dt>
              <dd className="t-num mt-1 text-[1.6rem] leading-none font-medium tracking-[-0.03em]">{gan.global.toLocaleString("id-ID")}</dd>
            </div>
            <div>
              <dt className="t-caption text-night-muted">Dari Indonesia</dt>
              <dd className="t-num mt-1 text-[1.6rem] leading-none font-medium tracking-[-0.03em]">
                {gan.indonesia.toLocaleString("id-ID")}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <RadarCard
            kind="rk"
            place="Sekitar Bromo"
            count="13 laporan"
            title="Langit yang dilaporkan jauh lebih terang."
            stats={[
              ["Rata-rata LM, 25 km", fmt(gan.rk.r25.mean, 2), `${gan.rk.r25.valid} laporan`],
              ["Rata-rata LM, 50 km", fmt(gan.rk.r50.mean, 2), `${gan.rk.r50.valid} valid`],
            ]}
            foot={
              <p className="t-caption mt-3 flex items-start gap-2 text-night-muted">
                <span className="mt-1 inline-block size-2.5 shrink-0 rounded-full border border-dashed border-white/50" />
                {gan.rk.r50.zero} laporan bernilai LM = 0 di sisi barat, tidak dapat ditafsirkan. Arah titik lainnya ilustratif, jaraknya
                sesuai data.
              </p>
            }
          >
            Tiga belas laporan tersebar 10–45 km dari Bromo. Angka di tiap titik adalah magnitudo batas (LM) yang dicatat pengamat.
          </RadarCard>
          <RadarCard
            kind="ruteng"
            place="Sekitar Ruteng"
            count="0 laporan"
            title="Tak satu pun laporan dalam 150 km."
            stats={[
              ["Laporan terdekat", `${gan.ruteng.nearestKm}`, `km, ${gan.ruteng.nearestName}`],
              ["Seluruh Nusa Tenggara", `${gan.ruteng.nusaTenggara}`, "observasi"],
            ]}
          >
            Ketiadaan data ini sendiri adalah temuan: kawasan ini belum tersentuh partisipasi warga, dan menjadi alasan untuk mendorong
            kampanye pengamatan di sana.
          </RadarCard>
        </div>

        <MagnitudeGap />

        <div className="mt-16 grid gap-8 md:mt-24 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
          <div className="relative">
            <Deco src={deco.flower} className="-top-28 right-0 hidden size-28 md:block lg:right-6" opacity={0.85} />
            <h3 className="relative text-[1.75rem] leading-[1.08] font-medium tracking-[-0.03em] md:text-[2.25rem]">
              Mengapa angka warga jauh lebih rendah?
            </h3>
            <p className="t-body mt-4 text-star-2">
              Rata-rata LM 2,7–3,3 setara langit perkotaan terang. Ini tidak berarti data satelit keliru. Light Pollution Map tetap menjadi
              dasar kuantitatif utama, dan laporan warga dibaca sebagai indikasi bahwa permukiman di sekeliling TNBTS sudah berlangit
              terang.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {gan.reasons.map((r, i) => (
              <motion.li
                key={r.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: i * 0.07,
                }}
                className="tile-night grid grid-cols-[auto_1fr] items-center gap-x-3.5 rounded-[18px] p-4 sm:flex sm:flex-col sm:items-start sm:p-5"
              >
                <span className="grid size-10 place-items-center rounded-[12px] bg-sky/10 text-sky ring-1 ring-sky/20 [&>svg]:size-5">
                  {icons[i]}
                </span>
                <p className="text-[1.05rem] font-medium tracking-[-0.015em] text-star sm:mt-4">{r.title}</p>
                <p className="t-body col-span-2 mt-2.5 text-[0.95rem] leading-relaxed text-star-2 sm:mt-1.5">{r.body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
