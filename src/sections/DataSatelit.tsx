"use client";

import clsx from "clsx";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Crossfade } from "@/components/Crossfade";
import { Deco } from "@/components/Deco";
import { Disclosure, Kicker, Segmented, spring } from "@/components/ui";
import { allskySrc, deco } from "@/data/assets";
import { lpm, sites, timeline, type SiteId } from "@/data/study";
import { fmt } from "@/lib/sky";

function Counter({ value, digits = 2 }: { value: number; digits?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const mv = useMotionValue(value - 0.6);
  const text = useTransform(mv, (v) => fmt(v, digits));
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, value, {
      type: "spring",
      stiffness: 70,
      damping: 18,
    });
    return () => c.stop();
  }, [inView, value, mv]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

/** Ukuran elemen dalam piksel, agar teks grafik tetap berukuran nyata di semua layar. */
function useSize<T extends HTMLElement>(initial: { w: number; h: number }) {
  const ref = useRef<T>(null);
  const [size, setSize] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setSize({
        w: Math.round(e.contentRect.width),
        h: Math.round(e.contentRect.height),
      }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

/* ---------- Timeline chart ---------- */
const Y0 = 21.38;
const Y1 = 21.74;

function trend(data: { year: number; sqm: number }[]) {
  const n = data.length;
  const mx = data.reduce((s, d) => s + d.year, 0) / n;
  const my = data.reduce((s, d) => s + d.sqm, 0) / n;
  const b = data.reduce((s, d) => s + (d.year - mx) * (d.sqm - my), 0) / data.reduce((s, d) => s + (d.year - mx) ** 2, 0);
  const a = my - b * mx;
  return [a + b * 2012, a + b * 2025];
}

function Timeline({ site }: { site: SiteId }) {
  const [hover, setHover] = useState<number | null>(null);
  const [box, { w: W, h: H }] = useSize<HTMLDivElement>({ w: 560, h: 280 });
  const PAD = { l: 40, r: 14, t: 16, b: 30 };
  const x = (year: number) => PAD.l + ((year - 2012) / 13) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v - Y0) / (Y1 - Y0)) * (H - PAD.t - PAD.b);
  const path = (data: { year: number; sqm: number }[]) =>
    data.map((d, i) => `${i ? "L" : "M"}${x(d.year).toFixed(1)},${y(d.sqm).toFixed(1)}`).join(" ");

  const data = timeline[site];
  const other = timeline[site === "rk" ? "ruteng" : "rk"];
  const [t0, t1] = trend(data);
  const color = site === "rk" ? "var(--color-sky)" : "var(--color-moss)";
  const h = hover != null ? data[hover] : data[data.length - 1];
  const first = data[0];
  const last = data[data.length - 1];
  const delta = last.sqm - first.sqm;

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left;
    const yr = Math.round(2012 + ((px - PAD.l) / (W - PAD.l - PAD.r)) * 13);
    setHover(Math.max(0, Math.min(13, yr - 2012)));
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-baseline justify-between gap-3">
        <p className="t-small text-star-2">SQM zenit 2012–2025</p>
        <p className="t-num t-small text-star">
          {h.year}: <span className="font-medium">{fmt(h.sqm, 2)}</span>
        </p>
      </div>
      <div ref={box} className="well-night relative mt-3 min-h-[240px] flex-1 overflow-hidden rounded-[16px] md:min-h-[280px]">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 size-full touch-pan-y select-none"
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setHover(null)}
          role="img"
          aria-label={`Grafik SQM ${sites[site].name} turun dari ${fmt(first.sqm)} pada 2012 menjadi ${fmt(last.sqm)} pada 2025`}
        >
          <defs>
            <linearGradient id={`fill-${site}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.3" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[21.4, 21.5, 21.6, 21.7].map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="rgba(231,240,236,0.07)" />
              <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="t-num fill-night-muted text-[11px]">
                {fmt(v, 1)}
              </text>
            </g>
          ))}
          {[2012, 2015, 2018, 2021, 2025].map((yr) => (
            <text key={yr} x={x(yr)} y={H - 10} textAnchor="middle" className="t-num fill-night-muted text-[11px]">
              {yr}
            </text>
          ))}
          <path d={path(other)} fill="none" stroke="rgba(231,240,236,0.2)" strokeWidth="1.25" strokeDasharray="2 4" />
          <motion.path
            key={`a-${site}`}
            d={`${path(data)} L${x(2025)},${H - PAD.b} L${x(2012)},${H - PAD.b} Z`}
            fill={`url(#fill-${site})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <line x1={x(2012)} x2={x(2025)} y1={y(t0)} y2={y(t1)} stroke={color} strokeOpacity="0.45" strokeDasharray="5 5" />
          <motion.path
            key={`l-${site}`}
            d={path(data)}
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
          {hover != null && <line x1={x(h.year)} x2={x(h.year)} y1={PAD.t} y2={H - PAD.b} stroke="rgba(231,240,236,0.25)" />}
          {data.map((d, i) => (
            <circle
              key={d.year}
              cx={x(d.year)}
              cy={y(d.sqm)}
              r={hover === i ? 5 : 2.8}
              fill={hover === i ? color : "#061117"}
              stroke={color}
              strokeWidth="1.6"
              style={{ transition: "r .2s" }}
            />
          ))}
        </svg>
      </div>
      <dl className="strip-night mt-3 grid-cols-3">
        <div>
          <dt className="t-caption text-night-muted">2012</dt>
          <dd className="t-num mt-0.5 text-[1.1rem] font-medium tracking-[-0.015em]">{fmt(first.sqm, 2)}</dd>
        </div>
        <div>
          <dt className="t-caption text-night-muted">2025</dt>
          <dd className="t-num mt-0.5 text-[1.1rem] font-medium tracking-[-0.015em]">{fmt(last.sqm, 2)}</dd>
        </div>
        <div>
          <dt className="t-caption text-night-muted">Perubahan</dt>
          <dd className="t-num mt-0.5 text-[1.1rem] font-medium tracking-[-0.015em] text-lamp">{fmt(delta, 2)}</dd>
        </div>
      </dl>
      <p className="t-caption mt-3 text-night-muted">
        Garis putus-putus tipis: kawasan lain sebagai pembanding. Nilai per tahun dibaca dari grafik Light Pollution Map (±0,01). SQM yang
        turun berarti langit makin terang.
      </p>
    </div>
  );
}

/* ---------- All-sky dome ---------- */
function AllSky({ site }: { site: SiteId }) {
  const d = lpm[site];
  const isRk = site === "rk";
  const pos = (bearing: number, r = 50) => {
    const rad = (bearing * Math.PI) / 180;
    return {
      left: `${50 - Math.sin(rad) * r}%`,
      top: `${50 - Math.cos(rad) * r}%`,
    };
  };
  return (
    <div className="relative">
      <div className="relative mx-auto aspect-square w-[62%] max-w-[300px] md:w-[70%]">
        <Deco src={deco.ring} className="inset-[-31%]" opacity={0.6} blend="screen" />
        <Crossfade
          src={allskySrc(site)}
          alt={
            isRk
              ? "Diagram all-sky Ranu Kumbolo: cincin skyglow dari hampir semua arah"
              : "Diagram all-sky TWA Ruteng: satu kubah cahaya ke arah kota"
          }
          className="absolute inset-0 rounded-full bg-night-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
          duration={600}
        />
        <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.45)]" />
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/20" />
        <div className="pointer-events-none absolute inset-[25%] rounded-full ring-1 ring-white/15" />
        {/* Arah mata angin, tepat di atas huruf ukiran cincin atlas (pandangan langit: Timur di kiri). */}
        {(
          [
            ["U", 0],
            ["T", 90],
            ["S", 180],
            ["B", 270],
          ] as const
        ).map(([l, b]) => (
          <span
            key={l}
            className="absolute -translate-x-1/2 -translate-y-1/2 font-serif text-[0.85rem] text-star/90 [text-shadow:0_0_8px_rgba(6,17,23,0.9)]"
            style={pos(b, 69.5)}
          >
            {l}
          </span>
        ))}
        {d.sources.map((s) => (
          <motion.span
            key={`${site}-${s.label}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring, delay: 0.35 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-night/85 px-2 py-0.5 text-[0.72rem] font-medium whitespace-nowrap text-lamp ring-1 ring-lamp/40 backdrop-blur"
            style={pos(s.angle, 31)}
          >
            {s.label}
          </motion.span>
        ))}
      </div>
      <div className="mx-auto mt-20 max-w-[260px]">
        <div className="h-1.5 rounded-full bg-[linear-gradient(90deg,#1d3f86,#1f6f9a,#2c8a6a,#8fb544,#e3b93c,#e2702f,#c63b2b)]" />
        <div className="t-caption mt-1.5 flex justify-between text-night-muted">
          <span>Gelap</span>
          <span>Kecerlangan langit</span>
          <span>Terang</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Ratio bar ---------- */
function RatioBar({ ratio }: { ratio: number }) {
  return (
    <div>
      <div className="flex h-3 gap-0.5 overflow-hidden rounded-full">
        <motion.div
          layout
          transition={spring}
          className="h-full rounded-l-full bg-sky/80"
          style={{ width: `${(1 / (1 + ratio)) * 100}%` }}
        />
        <motion.div
          layout
          transition={spring}
          className="h-full rounded-r-full bg-lamp"
          style={{ width: `${(ratio / (1 + ratio)) * 100}%` }}
        />
      </div>
      <div className="t-caption mt-2 flex justify-between">
        <span className="text-sky">Langit alami</span>
        <span className="text-lamp">Cahaya buatan +{fmt(ratio * 100, 1)}%</span>
      </div>
    </div>
  );
}

export function DataSatelit() {
  const [site, setSite] = useState<SiteId>("rk");
  const d = lpm[site];
  const isRk = site === "rk";

  const rows = [
    { k: "Kecerlangan total", v: `${fmt(d.bTotal, 3)} mcd/m²` },
    { k: "Cahaya buatan", v: `${fmt(d.bArtif, d.bArtif % 1 ? 1 : 0)} µcd/m²` },
    { k: "Kelas Bortle", v: d.bortleNote },
    {
      k: "Laju pertambahan cahaya",
      v: `+${fmt(d.growth, 2)}% per tahun`,
      warm: true,
    },
  ];

  return (
    <section id="data" data-section="data" data-theme="night" className="night relative pb-24 text-star md:pb-36">
      <Deco src={deco.band} className="inset-x-0 -bottom-48 h-[420px] -scale-x-100" imgClassName="object-cover" opacity={0.32} blend="screen" />
      <div className="wrap relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Kicker>Data satelit Light Pollution Map</Kicker>
            <h2 className="t-h2">Gelap di atas kepala, terang di cakrawala.</h2>
            <p className="t-lead mt-5 text-star-2">
              Model kecerlangan langit berbasis citra satelit malam memberi angka untuk setiap titik sampel, plus gambaran dari arah mana
              cahaya kota datang.
            </p>
          </div>
          <Segmented
            label="Pilih kawasan"
            value={site}
            onChange={setSite}
            options={[
              { value: "rk", label: "Ranu Kumbolo" },
              { value: "ruteng", label: "TWA Ruteng" },
            ]}
            className="w-full md:w-auto"
          />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {/* Angka utama */}
          <div className="panel-night rounded-[24px] p-6 md:col-span-5 md:p-7">
            <p className="t-small text-star-2">SQM zenit, epok {d.epoch}</p>
            <p className="t-display t-num mt-3 text-[clamp(4.5rem,18vw,7.25rem)]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={site}
                  initial={{ y: 30, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -30, opacity: 0, filter: "blur(6px)" }}
                  transition={spring}
                  className="inline-block"
                >
                  <Counter value={d.sqm} />
                </motion.span>
              </AnimatePresence>
            </p>
            <p className="t-small mt-1 text-star-2">
              mag/arcsec²
              {!isRk && `, estimasi 2025: ${fmt(lpm.ruteng.sqm2025, 2)}`}
            </p>
            <div className="tile-night mt-7 rounded-[16px] p-4">
              <p className="t-caption mb-3 text-star-2">Rasio cahaya buatan terhadap langit alami, R = {fmt(d.ratio, 3)}</p>
              <RatioBar ratio={d.ratio} />
            </div>
            <dl className="mt-5 divide-y divide-white/[0.08]">
              {rows.map((r) => (
                <div key={r.k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="t-small text-night-muted">{r.k}</dt>
                  <dd className={clsx("t-num text-right text-[0.98rem] font-medium", r.warm ? "text-lamp" : "text-star")}>{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel-night rounded-[24px] p-5 md:col-span-7 md:p-7">
            <Timeline site={site} />
          </div>

          {/* All-sky + narasi dalam satu kartu lebar */}
          <div className="panel-night relative overflow-hidden rounded-[24px] md:col-span-12">
            <Deco src={deco.warm} className="inset-x-[-10%] top-[4%] h-[42%] md:top-auto md:right-auto md:bottom-[-30%] md:h-[80%] md:w-[60%]" opacity={0.45} blend="screen" />
            <div className="relative grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="px-5 pt-6 pb-8 md:border-r md:border-white/[0.08] md:px-8 md:pt-8 md:pb-10">
                <p className="t-small text-star-2">Diagram all-sky</p>
                <p className="t-caption text-night-muted">Tengah adalah zenit, tepi adalah cakrawala</p>
                <div className="mt-20">
                  <AllSky site={site} />
                </div>
              </div>
              <div className="border-t border-white/[0.08] p-5 md:border-t-0 md:p-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={site}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="t-small font-medium text-lamp">{d.skyglow}</p>
                    <h3 className="mt-2 text-[1.6rem] leading-[1.1] font-medium tracking-[-0.03em] md:text-[2rem]">
                      {isRk ? "Dikepung dari segala arah." : "Satu kubah cahaya yang terisolasi."}
                    </h3>
                    <p className="t-body mt-4 text-star-2">
                      {isRk
                        ? "Elevasi 2.461 mdpl menipiskan kolom udara di atas pengamat, sehingga zenit masih relatif gelap. Tetapi cincin merah di tepi diagram menunjukkan skyglow dari Malang–Batu, Pasuruan–Probolinggo, dan Lumajang merambat masuk di hampir semua arah mata angin pada sudut rendah."
                        : "Pada data 2012, pendaran merah hanya terkonsentrasi tipis di sisi cakrawala yang mengarah ke Kota Ruteng. Sebagian besar kubah langit masih biru dan hijau. Namun cahayanya tumbuh lebih cepat, +7,16% per tahun, sehingga pada 2025 SQM di titik ini turun ke sekitar 21,44, hampir setara Ranu Kumbolo."}
                    </p>

                    <p className="t-caption mt-6 mb-2 text-night-muted">Sumber skyglow utama</p>
                    <ul className="strip-night strip-stack">
                      {d.sources.map((s) => (
                        <li key={s.label} className="flex items-center justify-between gap-4">
                          <span className="flex items-center gap-2.5">
                            <span className="relative size-2.5 rounded-full bg-lamp shadow-[0_0_12px_rgba(240,164,86,0.8)]" />
                            <span className="font-medium tracking-[-0.01em]">{s.label}</span>
                          </span>
                          <span className="t-num t-caption text-star-2">
                            {s.angle}°, {s.dir.toLowerCase()}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 border-l-2 border-lamp/60 pl-4 font-serif text-[1.08rem] leading-snug text-star">
                      {isRk
                        ? "Cahaya buatan sudah menambah sekitar 63% kecerlangan di atas langit alami di arah zenit."
                        : "Pola sebaran sumber cahaya ternyata sama pentingnya dengan nilai SQM di zenit: satu arah lebih mudah dimitigasi."}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <Disclosure title="Bagaimana angka ini diperoleh" className="mt-6">
                  <div className="t-body space-y-3 text-[0.98rem] text-star-2">
                    <p>
                      <span className="font-medium text-star">Akuisisi.</span> Nilai piksel diambil dari lapisan Sky Brightness Light
                      Pollution Map pada satu titik sampel di tiap kawasan. Lapisan ini adalah estimasi model, bukan pengukuran SQM
                      langsung.
                    </p>
                    <p>
                      <span className="font-medium text-star">Pengolahan.</span> Ranu Kumbolo dibaca pada epok 2025, Ruteng pada epok 2012.
                      Agar setara, nilai Ruteng 2025 diestimasi dari kurva tren tahunan. Rasio R = B<sub>buatan</sub> / B<sub>alami</sub>{" "}
                      dengan latar alami 0,171 mcd/m².
                    </p>
                    <p>
                      <span className="font-medium text-star">Interpretasi.</span> Peta spasial dan diagram all-sky dibaca secara kualitatif
                      untuk mengenali pusat kota sumber skyglow dan arah dominannya.
                    </p>
                  </div>
                </Disclosure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
