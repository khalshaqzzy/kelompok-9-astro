"use client";

import { motion, transform, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { Img } from "@/components/Img";
import { StarField } from "@/components/StarField";

const steps = [
  {
    big: "80%",
    text: "penduduk dunia kini hidup di bawah langit yang tercemar cahaya buatan.",
    cite: "Falchi dkk., 2016",
  },
  {
    big: "1 dari 3",
    text: "orang di dunia tak lagi bisa melihat Bima Sakti dari tempat tinggalnya.",
    cite: "Falchi dkk., 2016",
  },
  {
    big: "7–10%",
    text: "kenaikan kecerahan langit per tahun, menurut lebih dari 51.000 laporan warga pada 2011–2022.",
    cite: "Kyba dkk., 2023",
  },
  {
    big: "Bosscha",
    text: "pun ikut memudar. Langit Lembang menerang seiring tumbuhnya Bandung, tercatat 19,0–19,7 mag/arcsec² pada malam tanpa Bulan.",
    cite: "Herdiwijaya dkk., 2020",
  },
];

function Step({ i, p, step }: { i: number; p: MotionValue<number>; step: (typeof steps)[number] }) {
  const n = steps.length;
  const start = 0.22 + (i / n) * 0.6;
  const end = start + 0.6 / n;
  const mid1 = start + 0.04;
  const mid2 = end - 0.04;
  const opacity = useTransform(p, [start, mid1, mid2, end], [0, 1, 1, 0]);
  const y = useTransform(p, [start, mid1, mid2, end], [40, 0, 0, -40]);
  const blur = useTransform(p, [start, mid1, mid2, end], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  return (
    <motion.div style={{ opacity, y, filter: blur }} className="absolute inset-x-0 bottom-0">
      <p className="t-display t-num text-[clamp(4.5rem,22vw,10rem)] text-star">{step.big}</p>
      <p className="t-lead mt-3 max-w-[26rem] text-star/90">{step.text}</p>
      <p className="t-small mt-3 text-star/50">{step.cite}</p>
    </motion.div>
  );
}

export function Senja() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const inset = useTransform(p, [0, 0.14], [7, 0]);
  const radius = useTransform(p, [0, 0.14], [36, 0]);
  const clip = useTransform([inset, radius] as MotionValue<number>[], ([i, r]: number[]) => `inset(${i}% ${i}% ${i}% ${i}% round ${r}px)`);
  const night = useTransform(p, (v) => transform(v, [0.12, 0.5], [0, 1]));
  const starsO = useTransform(p, (v) => transform(v, [0.3, 0.62], [0, 1]));
  const scrim = useTransform(p, (v) => transform(v, [0.1, 0.4, 0.82, 0.92], [0.05, 0.55, 0.55, 0.85]));
  const imgScale = useTransform(p, [0, 1], [1.12, 1]);
  const ferns = useTransform(p, (v) => `brightness(${transform(v, [0.1, 0.5], [1, 0.08])}) saturate(${transform(v, [0.1, 0.5], [1, 0])})`);
  const fernY = useTransform(p, [0, 0.2], ["30%", "0%"]);
  const introO = useTransform(p, [0.02, 0.1, 0.18, 0.24], [0, 1, 1, 0]);
  const outroO = useTransform(p, [0.84, 0.92], [0, 1]);
  const outroY = useTransform(p, [0.84, 0.92], [30, 0]);

  const [lit, setLit] = useState(false);
  useMotionValueEvent(p, "change", (v) => setLit(v > 0.28));

  return (
    <section
      ref={ref}
      id="senja"
      data-section="senja"
      data-theme="night"
      aria-label="Mengapa langit gelap penting"
      className="night relative bg-paper"
      style={{ height: reduce ? "auto" : "520svh" }}
    >
      <div className={reduce ? "relative" : "sticky top-0 h-[100svh] overflow-hidden"}>
        <motion.div style={reduce ? undefined : { clipPath: clip }} className="absolute inset-0 bg-night">
          <motion.div style={reduce ? undefined : { scale: imgScale }} className="absolute inset-0">
            <Img src="/images/hero-dusk.jpg" srcMobile="/images/hero-dusk-m.jpg" alt="Senja di Ranu Kumbolo" className="absolute inset-0 size-full object-cover" />
            <motion.div style={{ opacity: reduce ? 1 : night }} className="absolute inset-0">
              <Img
                src="/images/night-milkyway.jpg"
                srcMobile="/images/night-milkyway-m.jpg"
                alt="Bima Sakti di atas Ranu Kumbolo"
                className="absolute inset-0 size-full object-cover"
              />
            </motion.div>
          </motion.div>
          <motion.div style={{ opacity: reduce ? 0.6 : scrim }} className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/10" />
          <motion.div style={{ opacity: reduce ? 1 : starsO }} className="absolute inset-0">
            {lit || reduce ? <StarField limitingMag={6.4} glow={0.12} milkyWay={0} count={900} seed={3} /> : null}
          </motion.div>

          {/* Fern silhouettes */}
          <motion.div
            aria-hidden
            style={reduce ? undefined : { filter: ferns, y: fernY }}
            className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between"
          >
            <div className="w-[38%] max-w-[300px] -translate-x-[18%] translate-y-[22%]">
              <Img src="/images/art/fern-left.png" alt="" className="h-auto w-full" />
            </div>
            <div className="w-[34%] max-w-[270px] translate-x-[20%] translate-y-[30%]">
              <Img src="/images/art/fern-right.png" alt="" className="h-auto w-full -scale-x-100" />
            </div>
          </motion.div>
          {/* Tepi bawah menyatu dengan latar Kawasan tanpa garis sambungan; diletakkan di atas lapisan bintang dan pakis. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-night to-transparent" />
        </motion.div>

        <div className="wrap relative flex h-full flex-col pt-24 pb-28 md:pb-20">
          <motion.div style={reduce ? undefined : { opacity: introO }} className="max-w-xl">
            <p className="t-small font-medium text-paper-3/90">Matahari terbenam di Ranu Kumbolo</p>
            <h2 className="t-h2 mt-3 text-paper-3">Begitu gelap turun, langit punya cerita yang lebih besar.</h2>
          </motion.div>

          <div className="relative mt-auto h-[60svh] max-w-2xl">
            {reduce ? (
              <div className="space-y-10">
                {steps.map((s) => (
                  <div key={s.big}>
                    <p className="t-display text-6xl text-star">{s.big}</p>
                    <p className="t-lead mt-2 text-star/90">{s.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              steps.map((s, i) => <Step key={s.big} i={i} p={p} step={s} />)
            )}
            <motion.div style={reduce ? undefined : { opacity: outroO, y: outroY }} className="absolute inset-x-0 bottom-0">
              <h2 className="t-h2 max-w-[18ch] text-star">Langit yang masih gelap kini jadi sumber daya yang langka.</h2>
              <p className="t-lead mt-4 max-w-[30rem] text-star/80">
                Ia juga modal utama astrowisata: wisata yang mengajak orang menikmati dan memahami langit malam. Ranu Kumbolo salah satu yang masih memilikinya.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
