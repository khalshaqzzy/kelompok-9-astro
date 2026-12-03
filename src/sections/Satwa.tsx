"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { useState } from "react";
import { Img } from "@/components/Img";
import { Kicker, Segmented } from "@/components/ui";

const fauna = [
  {
    img: "/images/fauna-macan-tutul.png",
    name: "Macan tutul jawa",
    latin: "Panthera pardus melas",
    where: "TNBTS",
    body: "Predator puncak terakhir di Pulau Jawa, subspesies endemik yang sudah tertekan perburuan, hilangnya habitat, dan berkurangnya mangsa.",
    tilt: -2,
  },
  {
    img: "/images/fauna-celepuk.png",
    name: "Celepuk flores",
    latin: "Otus alfredi",
    where: "TWA Ruteng, status Genting",
    body: "Burung hantu endemik Flores berstatus Genting. Ditemukan kembali pada 1994 di lereng utara Poco Mandasawu, di dalam TWA Ruteng, pada 1.400 m.",
    tilt: 1.5,
  },
];

const sources = {
  regional: {
    title: "Skyglow regional",
    from: "Kota-kota di sekeliling TNBTS",
    traits: ["Redup", "Menyebar luas", "Berlangsung terus-menerus"],
    body: "Sulit dikendalikan dari dalam kawasan. Penanganannya lewat regulasi penerangan di kabupaten dan kota sekitar.",
  },
  lokal: {
    title: "Cahaya lokal",
    from: "Senter, lampu tenda, dan Desa Ranupani",
    traits: ["Terang di jarak dekat", "Tepat di habitat tepi danau", "Sepenuhnya bisa diatur pengelola"],
    body: "Dengan kuota hingga 200 pendaki per hari di satu cekungan danau, mengatur cahaya lokal adalah mitigasi yang paling cepat terasa dampaknya.",
  },
};

export function Satwa() {
  const [src, setSrc] = useState<"regional" | "lokal">("lokal");
  const s = sources[src];
  return (
    <section id="satwa" data-section="satwa" data-theme="night" className="night relative bg-night pb-24 text-star md:pb-36">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
          <div>
            <Kicker>Dampak ALAN pada ekosistem nokturnal</Kicker>
            <h2 className="t-h2">Bukan hanya bintang yang kehilangan malam.</h2>
            <p className="t-lead mt-5 text-star-2">
              Cahaya buatan pada malam hari (ALAN) mengacaukan siklus terang–gelap yang menjadi jam biologis makhluk hidup. Meta-analisis Sanders dkk. (2021) menemukan respons kuat pada kadar hormon, waktu mulai aktivitas, dan sifat sejarah hidup, bahkan pada tingkat cahaya rendah.
            </p>
            <p className="t-body mt-4 text-star-2">
              Di sekitar Ranu Kumbolo hidup serangga malam, kelelawar, burung hantu, dan amfibi yang sensitif terhadap cahaya.
            </p>
          </div>

          <div className="panel-night rounded-[28px] p-5 md:p-7">
            <p className="t-small mb-3 text-night-muted">Di Ranu Kumbolo, ALAN datang dari dua sumber</p>
            <Segmented
              label="Sumber cahaya"
              value={src}
              onChange={setSrc}
              options={[
                { value: "regional", label: "Skyglow regional" },
                { value: "lokal", label: "Cahaya lokal" },
              ]}
              className="w-full"
            />
            <div className="relative mt-5 h-40 overflow-hidden rounded-2xl bg-night-2 ring-1 ring-white/[0.06]">
              {/* lake basin scene */}
              <svg viewBox="0 0 400 160" className="absolute inset-0 size-full" aria-hidden>
                <defs>
                  <radialGradient id="tent" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#ffe2b0" stopOpacity=".9" />
                    <stop offset="1" stopColor="#ffb060" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="dome" x1="0" x2="0" y1="1" y2="0">
                    <stop offset="0" stopColor="#f0a456" stopOpacity=".55" />
                    <stop offset=".6" stopColor="#f0a456" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.rect x="0" y="0" width="400" height="160" fill="url(#dome)" animate={{ opacity: src === "regional" ? 1 : 0.15 }} transition={{ duration: 0.6 }} />
                <path d="M0 95 C 60 60, 110 58, 150 85 S 250 110, 290 80 S 370 60, 400 80 V160 H0Z" fill="#0b1c22" />
                <ellipse cx="205" cy="128" rx="120" ry="16" fill="#123543" />
                {[150, 172, 230, 262, 285].map((x, i) => (
                  <g key={x}>
                    <motion.circle
                      cx={x}
                      cy={118 - (i % 2) * 4}
                      r="22"
                      fill="url(#tent)"
                      animate={{ opacity: src === "lokal" ? [0.7, 1, 0.8] : 0.08, scale: src === "lokal" ? 1 : 0.5 }}
                      transition={{ duration: 2.4, repeat: src === "lokal" ? Infinity : 0, repeatType: "mirror", delay: i * 0.3 }}
                    />
                    <path d={`M${x - 6} ${122 - (i % 2) * 4} L${x} ${112 - (i % 2) * 4} L${x + 6} ${122 - (i % 2) * 4}Z`} fill="#2a2018" />
                  </g>
                ))}
              </svg>
              <span className="absolute top-3 left-3 rounded-full bg-night/70 px-2.5 py-1 text-[0.72rem] text-star-2 backdrop-blur">{s.from}</span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.traits.map((t) => (
                <motion.li
                  key={`${src}-${t}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={clsx("rounded-full px-3 py-1.5 text-[0.82rem] ring-1", src === "lokal" ? "bg-lamp/10 text-lamp ring-lamp/25" : "bg-white/5 text-star-2 ring-white/10")}
                >
                  {t}
                </motion.li>
              ))}
            </ul>
            <p className="t-body mt-4 text-[0.98rem] text-star-2">{s.body}</p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
          {fauna.map((f, i) => (
            <motion.article
              key={f.name}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: f.tilt }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ type: "spring", stiffness: 90, damping: 16, delay: i * 0.1 }}
              whileHover={{ rotate: 0, y: -6 }}
              className="grain relative overflow-hidden rounded-[28px] bg-paper-3 p-5 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] md:p-7"
            >
              <div className="relative -mx-4 -mt-3 aspect-square">
                <Img src={f.img} alt={`Ilustrasi cat air ${f.name}`} className="absolute inset-0 size-full object-contain" />
              </div>
              <div className="relative">
                <p className="t-small text-fern">{f.where}</p>
                <h3 className="mt-1 text-[1.6rem] leading-tight font-medium tracking-[-0.03em]">{f.name}</h3>
                <p className="font-serif text-[1rem] text-ink-muted italic">{f.latin}</p>
                <p className="t-body mt-3 text-[1rem] text-ink-2">{f.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-[0.8rem] leading-relaxed text-night-muted">
          Sesuai batasan studi, dampak pada satwa dikaji lewat pustaka tanpa pengukuran biologis langsung. Besarnya dampak di lokasi masih memerlukan survei ekologi lanjutan.
        </p>
      </div>
    </section>
  );
}
