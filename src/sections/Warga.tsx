"use client";

import { motion } from "motion/react";
import { Img } from "@/components/Img";
import { sm } from "@/components/Crossfade";
import { Disclosure, Kicker } from "@/components/ui";
import { gan } from "@/data/study";
import { fmt } from "@/lib/sky";

function Radar({ kind }: { kind: "rk" | "ruteng" }) {
  const size = 280;
  const c = size / 2;
  const isRk = kind === "rk";
  // Skala mengikuti peta latar: setengah lebar gambar = 55 km (Bromo) atau 200 km (Ruteng).
  const halfKm = isRk ? 55 : 200;
  const r = (km: number) => (km / halfKm) * c;
  const map = isRk ? "/images/gen/peta/radar-bromo.webp" : "/images/gen/peta/radar-ruteng.webp";
  const rings = isRk ? [25, 50] : [50, 100, 150];

  return (
    <div className="relative aspect-square w-full">
    <div className="absolute inset-0 overflow-hidden rounded-full bg-night-2 ring-1 ring-white/10">
      <Img src={map} srcMobile={sm(map)} alt="" className="absolute inset-0 size-full object-cover brightness-[1.45] contrast-[1.05] saturate-[1.1]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_55%,rgba(10,26,34,0.75)_100%)]" />
    </div>
    <svg viewBox={`0 0 ${size} ${size}`} className="relative w-full" role="img" aria-label={isRk ? "Sebaran 13 observasi Globe at Night dalam radius 50 km dari Bromo" : "Tidak ada observasi dalam radius 150 km dari Ruteng"}>
      <defs>
        <radialGradient id={`rg-${kind}`}>
          <stop offset="0" stopColor={isRk ? "#7cc3dd" : "#a9cc6c"} stopOpacity=".12" />
          <stop offset="1" stopColor={isRk ? "#7cc3dd" : "#a9cc6c"} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={c} cy={c} r={c - 1} fill={`url(#rg-${kind})`} />
      {rings.map((km) => (
        <g key={km}>
          <circle cx={c} cy={c} r={r(km)} fill="none" stroke="rgba(231,240,236,0.16)" strokeDasharray={km === 150 && !isRk ? "0" : "3 4"} />
          <text x={c + 4} y={c - r(km) + 12} className="t-num fill-star-2 text-[9px] [paint-order:stroke] [stroke:rgba(10,26,34,0.85)] [stroke-width:3px]">
            {km} km
          </text>
        </g>
      ))}
      {!isRk && <circle cx={c} cy={c} r={r(150)} fill="rgba(169,204,108,0.05)" stroke="rgba(169,204,108,0.5)" />}
      {/* sweep */}
      <motion.g
        style={{ originX: `${c}px`, originY: `${c}px` }}
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <path d={`M${c},${c} L${c},${1} A${c - 1},${c - 1} 0 0,1 ${c + (c - 1) * Math.sin(0.5)},${c - (c - 1) * Math.cos(0.5)} Z`} fill={isRk ? "rgba(124,195,221,0.12)" : "rgba(169,204,108,0.1)"} />
      </motion.g>
      <circle cx={c} cy={c} r="4" fill={isRk ? "#7cc3dd" : "#a9cc6c"} />
      <text x={c} y={c + 18} textAnchor="middle" className="fill-star text-[10px] font-medium">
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
              transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 300, damping: 18 }}
              style={{ originX: `${px}px`, originY: `${py}px` }}
            >
              {zero ? (
                <circle cx={px} cy={py} r="4" fill="none" stroke="rgba(231,240,236,0.45)" strokeDasharray="1.5 1.5" />
              ) : (
                <>
                  <circle cx={px} cy={py} r={3 + p.lm * 1.1} fill="#e7f0ec" fillOpacity={0.12 + p.lm * 0.12} />
                  <circle cx={px} cy={py} r="2.5" fill="#e7f0ec" />
                  <text x={px + 7} y={py + 3.5} className="t-num fill-star text-[9.5px] font-medium">
                    {p.lm}
                  </text>
                </>
              )}
            </motion.g>
          );
        })}
      {!isRk && (
        <g>
          <line x1={c} y1={c} x2={c + r(173)} y2={c} stroke="rgba(231,240,236,0.25)" strokeDasharray="2 3" />
          <circle cx={c + r(173)} cy={c} r="3" fill="#e7f0ec" />
          <text x={c + r(173) - 4} y={c - 8} textAnchor="end" className="fill-star-2 text-[9px]">
            Magepanda, 173 km
          </text>
        </g>
      )}
    </svg>
    </div>
  );
}

export function Warga() {
  return (
    <section id="warga" data-section="warga" data-theme="night" className="night relative bg-night pb-24 text-star md:pb-36">
      <div className="wrap">
        <div className="max-w-2xl">
          <Kicker>Sains warga Globe at Night, 2020–2025</Kicker>
          <h2 className="t-h2">Apa yang dilihat mata warga?</h2>
          <p className="t-lead mt-5 text-star-2">
            Pengamat membandingkan rasi bintang di langit dengan peta bintang bermagnitudo 1 sampai 7. Dari {gan.global.toLocaleString("id-ID")} laporan di seluruh dunia, {gan.indonesia.toLocaleString("id-ID")} berasal dari Indonesia.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          <article className="panel-night rounded-[28px] p-6 md:p-8">
            <div className="flex items-baseline justify-between">
              <h3 className="t-h3">Sekitar Bromo</h3>
              <span className="t-small text-night-muted">13 observasi</span>
            </div>
            <div className="mx-auto mt-4 max-w-[320px]">
              <Radar kind="rk" />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {[
                ["Rata-rata LM, radius 25 km", fmt(gan.rk.r25.mean, 2)],
                ["Rata-rata LM, radius 50 km", fmt(gan.rk.r50.mean, 2)],
                ["NELM yang diharapkan (Bortle 4)", gan.rk.expectedNelm],
                ["Selisih", gan.rk.gap],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-white/[0.04] p-3.5 ring-1 ring-white/[0.06]">
                  <dt className="t-small text-night-muted">{k}</dt>
                  <dd className="t-num mt-1 text-[1.15rem] font-medium tracking-[-0.02em]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-center gap-2 text-[0.75rem] text-night-muted">
              <span className="inline-block size-2.5 rounded-full border border-dashed border-white/50" /> 7 laporan bernilai LM = 0 di sisi barat, tidak dapat ditafsirkan. Arah titik lainnya ilustratif, jaraknya sesuai data.
            </p>
          </article>

          <article className="panel-night flex flex-col rounded-[28px] p-6 md:p-8">
            <div className="flex items-baseline justify-between">
              <h3 className="t-h3">Sekitar Ruteng</h3>
              <span className="t-small text-night-muted">0 observasi</span>
            </div>
            <div className="mx-auto mt-4 w-full max-w-[320px]">
              <Radar kind="ruteng" />
            </div>
            <p className="t-display mt-4 text-[2.2rem]">Tak satu pun laporan dalam 150 km.</p>
            <p className="t-body mt-3 text-star-2">
              Seluruh Nusa Tenggara hanya punya {gan.ruteng.nusaTenggara} observasi pada periode yang sama. Ketiadaan data ini sendiri adalah temuan: kawasan ini belum tersentuh partisipasi warga, dan menjadi alasan untuk mendorong kampanye pengamatan di sana.
            </p>
          </article>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
          <div>
            <h3 className="t-h3">Mengapa angka warga jauh lebih rendah?</h3>
            <p className="t-body mt-3 text-star-2">
              Rata-rata LM 2,7–3,3 setara langit perkotaan terang. Ini tidak berarti data satelit keliru. Light Pollution Map tetap menjadi dasar kuantitatif utama, dan laporan warga dibaca sebagai indikasi bahwa permukiman di sekeliling TNBTS sudah berlangit terang.
            </p>
          </div>
          <div>
            {gan.reasons.map((r, i) => (
              <Disclosure key={r.title} title={r.title} defaultOpen={i === 0}>
                <p className="t-body text-[0.98rem] text-star-2">{r.body}</p>
              </Disclosure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
