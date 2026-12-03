"use client";

import clsx from "clsx";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Disclosure, Kicker, Segmented, spring } from "@/components/ui";
import { lpm, sites, timeline, type SiteId } from "@/data/study";
import { fmt } from "@/lib/sky";

function Counter({ value, digits = 2 }: { value: number; digits?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const mv = useMotionValue(value - 0.6);
  const text = useTransform(mv, (v) => fmt(v, digits));
  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, value, { type: "spring", stiffness: 70, damping: 18 });
    return () => c.stop();
  }, [inView, value, mv]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

/* ---------- Timeline chart ---------- */
const W = 360;
const H = 190;
const PAD = { l: 34, r: 12, t: 14, b: 26 };
const Y0 = 21.38;
const Y1 = 21.74;
const x = (year: number) => PAD.l + ((year - 2012) / 13) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - (v - Y0) / (Y1 - Y0)) * (H - PAD.t - PAD.b);

function trend(data: { year: number; sqm: number }[]) {
  const n = data.length;
  const mx = data.reduce((s, d) => s + d.year, 0) / n;
  const my = data.reduce((s, d) => s + d.sqm, 0) / n;
  const b = data.reduce((s, d) => s + (d.year - mx) * (d.sqm - my), 0) / data.reduce((s, d) => s + (d.year - mx) ** 2, 0);
  const a = my - b * mx;
  return [a + b * 2012, a + b * 2025];
}

function path(data: { year: number; sqm: number }[]) {
  return data.map((d, i) => `${i ? "L" : "M"}${x(d.year).toFixed(1)},${y(d.sqm).toFixed(1)}`).join(" ");
}

function Timeline({ site }: { site: SiteId }) {
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<SVGSVGElement>(null);
  const data = timeline[site];
  const other = timeline[site === "rk" ? "ruteng" : "rk"];
  const [t0, t1] = trend(data);
  const color = site === "rk" ? "var(--color-sky)" : "var(--color-moss)";
  const h = hover != null ? data[hover] : data[data.length - 1];

  const onMove = (e: React.PointerEvent) => {
    const svg = ref.current;
    if (!svg) return;
    const r = svg.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const yr = Math.round(2012 + ((px - PAD.l) / (W - PAD.l - PAD.r)) * 13);
    setHover(Math.max(0, Math.min(13, yr - 2012)));
  };

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="t-small text-night-muted">SQM zenit 2012–2025</p>
        <p className="t-num t-small text-star">
          {h.year}: <span className="font-medium">{fmt(h.sqm, 2)}</span>
        </p>
      </div>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 w-full touch-pan-y select-none"
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={() => setHover(null)}
        role="img"
        aria-label={`Grafik SQM ${sites[site].name} turun dari ${fmt(data[0].sqm)} pada 2012 menjadi ${fmt(data[13].sqm)} pada 2025`}
      >
        <defs>
          <linearGradient id={`fill-${site}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.28" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[21.4, 21.5, 21.6, 21.7].map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="rgba(231,240,236,0.08)" />
            <text x={PAD.l - 6} y={y(v) + 3.5} textAnchor="end" className="t-num fill-night-muted text-[9.5px]">
              {fmt(v, 1)}
            </text>
          </g>
        ))}
        {[2012, 2015, 2018, 2021, 2025].map((yr) => (
          <text key={yr} x={x(yr)} y={H - 8} textAnchor="middle" className="t-num fill-night-muted text-[9.5px]">
            {yr}
          </text>
        ))}
        <path d={path(other)} fill="none" stroke="rgba(231,240,236,0.18)" strokeWidth="1.25" strokeDasharray="2 3" />
        <motion.path
          key={`a-${site}`}
          d={`${path(data)} L${x(2025)},${H - PAD.b} L${x(2012)},${H - PAD.b} Z`}
          fill={`url(#fill-${site})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <line x1={x(2012)} x2={x(2025)} y1={y(t0)} y2={y(t1)} stroke={color} strokeOpacity="0.45" strokeDasharray="4 4" />
        <motion.path
          key={`l-${site}`}
          d={path(data)}
          fill="none"
          stroke={color}
          strokeWidth="2.25"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {data.map((d, i) => (
          <circle
            key={d.year}
            cx={x(d.year)}
            cy={y(d.sqm)}
            r={hover === i ? 4.5 : 2.4}
            fill={hover === i ? color : "var(--color-night)"}
            stroke={color}
            strokeWidth="1.5"
            style={{ transition: "r .2s" }}
          />
        ))}
        {hover != null && <line x1={x(h.year)} x2={x(h.year)} y1={PAD.t} y2={H - PAD.b} stroke="rgba(231,240,236,0.25)" />}
      </svg>
      <p className="mt-1 text-[0.72rem] text-night-muted">
        Garis putus-putus: kawasan lain sebagai pembanding. Nilai per tahun dibaca dari grafik Light Pollution Map (±0,01).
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
    return { left: `${50 - Math.sin(rad) * r}%`, top: `${50 - Math.cos(rad) * r}%` };
  };
  return (
    <div>
      <p className="t-small text-night-muted">Diagram all-sky: tengah = zenit, tepi = cakrawala</p>
      <div className="relative mx-auto mt-4 aspect-square w-[78%] max-w-[300px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={site}
            initial={{ opacity: 0, scale: 0.94, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.04, rotate: 8 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 overflow-hidden rounded-full"
            style={{
              background: isRk
                ? "radial-gradient(circle, #1d3f86 0%, #1f5f9a 26%, #2c8a6a 46%, #8fb544 62%, #e3b93c 74%, #e2702f 86%, #c63b2b 100%)"
                : "radial-gradient(circle, #1d3f86 0%, #1f5f9a 34%, #2c8a6a 58%, #6fae4a 78%, #a7c24a 94%, #c8c24a 100%)",
            }}
          >
            {!isRk && (
              <div
                className="absolute inset-0"
                style={{
                  background: `conic-gradient(from ${180 - d.sources[0].angle - 28}deg, rgba(226,90,40,0.95) 0deg, rgba(226,150,50,0.6) 28deg, rgba(226,90,40,0.95) 56deg, transparent 60deg 360deg)`,
                  WebkitMaskImage: "radial-gradient(circle, transparent 58%, black 88%)",
                  maskImage: "radial-gradient(circle, transparent 58%, black 88%)",
                }}
              />
            )}
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_60%,rgba(0,0,0,0.25))]" />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/20" />
        <div className="pointer-events-none absolute inset-[25%] rounded-full ring-1 ring-white/15" />
        {[
          ["U", 0],
          ["T", 90],
          ["S", 180],
          ["B", 270],
        ].map(([l, b]) => (
          <span key={l} className="absolute -translate-x-1/2 -translate-y-1/2 text-[0.7rem] font-medium text-star" style={pos(b as number, 58)}>
            {l}
          </span>
        ))}
        {d.sources.map((s) => (
          <motion.span
            key={`${site}-${s.label}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring, delay: 0.35 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-night/85 px-2 py-0.5 text-[0.7rem] font-medium whitespace-nowrap text-lamp ring-1 ring-lamp/40 backdrop-blur"
            style={pos(s.angle, 31)}
          >
            {s.label}
          </motion.span>
        ))}
      </div>
      <p className="t-small mt-8 text-center text-star-2">{d.skyglow}</p>
    </div>
  );
}

/* ---------- Ratio bar ---------- */
function RatioBar({ ratio }: { ratio: number }) {
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full bg-white/5">
        <motion.div layout transition={spring} className="h-full bg-sky/80" style={{ width: `${(1 / (1 + ratio)) * 100}%` }} />
        <motion.div layout transition={spring} className="h-full bg-lamp" style={{ width: `${(ratio / (1 + ratio)) * 100}%` }} />
      </div>
      <div className="mt-2 flex justify-between text-[0.75rem]">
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
    { k: "Laju pertambahan cahaya", v: `+${fmt(d.growth, 2)}% per tahun`, warm: true },
  ];

  return (
    <section id="data" data-section="data" data-theme="night" className="night relative bg-night pb-24 text-star md:pb-36">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Kicker>Data satelit Light Pollution Map</Kicker>
            <h2 className="t-h2">Gelap di atas kepala, terang di cakrawala.</h2>
            <p className="t-lead mt-5 text-star-2">
              Model kecerlangan langit berbasis citra satelit malam memberi angka untuk setiap titik sampel, plus gambaran dari arah mana cahaya kota datang.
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

        <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
          {/* Headline number */}
          <div className="panel-night rounded-[28px] p-6 md:col-span-5 md:p-8">
            <p className="t-small text-night-muted">SQM zenit, epok {d.epoch}</p>
            <p className="t-display t-num mt-3 text-[clamp(4.5rem,18vw,7.5rem)]">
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
              mag/arcsec²{!isRk && `, estimasi 2025: ${fmt(lpm.ruteng.sqm2025, 2)}`}
            </p>
            <div className="mt-8">
              <p className="t-small mb-3 text-night-muted">Rasio cahaya buatan terhadap langit alami (R = {fmt(d.ratio, 3)})</p>
              <RatioBar ratio={d.ratio} />
            </div>
            <dl className="mt-8 divide-y divide-white/[0.08]">
              {rows.map((r) => (
                <div key={r.k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="t-small text-night-muted">{r.k}</dt>
                  <dd className={clsx("t-num text-right text-[0.98rem] font-medium", r.warm ? "text-lamp" : "text-star")}>{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel-night rounded-[28px] p-6 md:col-span-7 md:p-8">
            <Timeline site={site} />
          </div>

          <div className="panel-night rounded-[28px] p-6 md:col-span-5 md:p-8">
            <AllSky site={site} />
          </div>

          <div className="panel-night rounded-[28px] p-6 md:col-span-7 md:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={site} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                <h3 className="t-h3">{isRk ? "Dikepung dari segala arah" : "Satu kubah cahaya yang terisolasi"}</h3>
                <p className="t-body mt-3 text-star-2">
                  {isRk
                    ? "Elevasi 2.461 mdpl menipiskan kolom udara di atas pengamat, sehingga zenit masih relatif gelap. Tetapi cincin merah di tepi diagram menunjukkan skyglow dari Malang–Batu, Pasuruan–Probolinggo, dan Lumajang merambat masuk di hampir semua arah mata angin pada sudut rendah."
                    : "Pada data 2012, pendaran merah hanya terkonsentrasi tipis di sisi cakrawala yang mengarah ke Kota Ruteng. Sebagian besar kubah langit masih biru dan hijau. Namun cahayanya tumbuh lebih cepat, +7,16% per tahun, sehingga pada 2025 SQM di titik ini turun ke sekitar 21,44, hampir setara Ranu Kumbolo."}
                </p>
                <p className="t-body mt-3 text-star">
                  {isRk
                    ? "Cahaya buatan sudah menambah sekitar 63% kecerlangan di atas langit alami di arah zenit."
                    : "Pola sebaran sumber cahaya ternyata sama pentingnya dengan nilai SQM di zenit: satu arah lebih mudah dimitigasi."}
                </p>
              </motion.div>
            </AnimatePresence>
            <Disclosure title="Bagaimana angka ini diperoleh" className="mt-6">
              <div className="t-body space-y-3 text-[0.98rem] text-star-2">
                <p>
                  <span className="font-medium text-star">Akuisisi.</span> Nilai piksel diambil dari lapisan Sky Brightness Light Pollution Map pada satu titik sampel di tiap kawasan. Lapisan ini adalah estimasi model, bukan pengukuran SQM langsung.
                </p>
                <p>
                  <span className="font-medium text-star">Pengolahan.</span> Ranu Kumbolo dibaca pada epok 2025, Ruteng pada epok 2012. Agar setara, nilai Ruteng 2025 diestimasi dari kurva tren tahunan. Rasio R = B<sub>buatan</sub> / B<sub>alami</sub> dengan latar alami 0,171 mcd/m².
                </p>
                <p>
                  <span className="font-medium text-star">Interpretasi.</span> Peta spasial dan diagram all-sky dibaca secara kualitatif untuk mengenali pusat kota sumber skyglow dan arah dominannya.
                </p>
              </div>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  );
}
