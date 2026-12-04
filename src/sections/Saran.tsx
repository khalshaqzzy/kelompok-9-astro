"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Img } from "@/components/Img";
import { QuizLink } from "@/components/QuizLink";
import { Kicker, spring } from "@/components/ui";
import { recommendations } from "@/data/study";

const findings = [
  {
    figure: "21,47",
    unit: "mag/arcsec²",
    title: "Langitnya masih baik, tapi mulai terang",
    body: "Bortle 4 di zenit. Cahaya buatan sudah menambah sekitar 63% kecerlangan di atas langit alami dan naik 4,92% per tahun, terutama dari Malang–Batu, Pasuruan–Probolinggo, dan Lumajang.",
    tone: "fern",
  },
  {
    figure: "±2035",
    unit: "titik balik",
    title: "Cahaya buatan bisa melampaui langit alami",
    body: "Jika tren berlanjut, cahaya buatan akan melampaui kecerlangan alami. Skyglow regional dan lampu kemah berpotensi mengganggu satwa nokturnal, termasuk macan tutul jawa.",
    tone: "lamp",
  },
  {
    figure: "Bima Sakti",
    unit: "di atas danau",
    title: "Daya tariknya kuat, pasarnya dekat",
    body: "Bima Sakti, pantulan danau, dan budaya Tengger jadi daya tarik utama, dekat dengan pasar Bromo. Batasannya ada pada kuota, pemandu, dan fasilitas.",
    tone: "leaf",
  },
  {
    figure: "2,87",
    unit: "dari 5",
    title: "Layak bersyarat",
    body: "Hambatannya ada pada akses, pemandu, dan fasilitas, bukan langitnya. TWA Ruteng meraih 3,13 berkat akses jalan dan kedekatan dengan kota, meski lebih sering hujan.",
    tone: "petal",
  },
] as const;

const toneClass = {
  fern: "text-fern",
  lamp: "text-ochre",
  leaf: "text-leaf-deep",
  petal: "text-petal",
};

function Rekomendasi() {
  const [id, setId] = useState<string>(recommendations[0].id);
  const r = recommendations.find((x) => x.id === id)!;
  return (
    <div className="panel-paper overflow-hidden rounded-[32px] md:grid md:grid-cols-[0.9fr_1.1fr]">
      <div className="border-b border-ink/8 p-2 md:border-r md:border-b-0 md:p-3" role="tablist" aria-label="Pilih pemangku kepentingan">
        <div className="grid grid-cols-2 gap-1 md:flex md:flex-col">
          {recommendations.map((x) => {
            const active = x.id === id;
            return (
              <button
                key={x.id}
                role="tab"
                aria-selected={active}
                onClick={() => setId(x.id)}
                className={clsx(
                  "relative rounded-[20px] px-4 py-3 text-left transition-colors md:py-4",
                  active ? "text-paper-3" : "text-ink-2 hover:bg-ink/[0.04]",
                )}
              >
                {active && <motion.span layoutId="rec-pill" transition={spring} className="absolute inset-0 rounded-[20px] bg-ink" />}
                <span className="relative block text-[0.98rem] font-medium tracking-[-0.015em]">{x.who}</span>
                <span className={clsx("relative hidden text-[0.82rem] md:block", active ? "text-paper-3/65" : "text-ink-muted")}>
                  {x.full}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="min-h-[300px] p-5 md:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.29 }}
          >
            <p className="t-small text-ink-muted md:hidden">{r.full}</p>
            <ul className="mt-2 space-y-3 md:mt-0">
              {r.items.map((it, i) => (
                <motion.li
                  key={it}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.07 + i * 0.05, duration: 0.39 }}
                  className="flex items-start gap-3 rounded-2xl bg-paper/70 p-4 ring-1 ring-ink/[0.06]"
                >
                  <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-fern" aria-hidden>
                    <path d="M8 1.5l1.6 4.9 4.9 1.6-4.9 1.6L8 14.5l-1.6-4.9L1.5 8l4.9-1.6z" fill="currentColor" />
                  </svg>
                  <span className="text-[1.02rem] leading-snug tracking-[-0.01em] text-ink">{it}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Saran() {
  return (
    <section id="saran" data-section="saran" data-theme="paper" className="grain relative overflow-hidden bg-paper pb-28 text-ink md:pb-40">
      <div className="wrap">
        <div className="max-w-2xl">
          <Kicker tone="paper">Kesimpulan</Kicker>
          <h2 className="t-h2">Empat temuan utama.</h2>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-2 md:gap-4">
          {findings.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.91, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.08 }}
              className="flex flex-col rounded-[28px] bg-paper-3/80 p-6 ring-1 ring-ink/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] md:p-8"
            >
              <p className={clsx("t-display t-num text-[clamp(2.6rem,7vw,3.6rem)]", toneClass[f.tone])}>{f.figure}</p>
              <p className="t-small text-ink-muted">{f.unit}</p>
              <h3 className="mt-6 text-[1.3rem] leading-tight font-medium tracking-[-0.025em]">{f.title}</h3>
              <p className="t-body mt-2 text-[1rem] text-ink-2">{f.body}</p>
            </motion.article>
          ))}
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          <div>
            <Kicker tone="paper">Saran</Kicker>
            <h2 className="t-h2">Siapa melakukan apa.</h2>
            <p className="t-lead mt-5 text-ink-2">Menjaga langit Ranu Kumbolo butuh kerja sama beberapa pihak.</p>
          </div>
          <Rekomendasi />
        </div>
      </div>

      <div className="wrap relative mt-24 md:mt-32">
        <div className="relative mx-auto max-w-3xl text-center">
          <motion.div
            aria-hidden
            initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 37, damping: 14 }}
            className="pointer-events-none mx-auto mb-6 size-28 md:size-36"
          >
            <Img src="/images/art/flower-coral.png" alt="" className="size-full object-contain" />
          </motion.div>
          <p className="t-display text-[clamp(2.2rem,7.5vw,4.6rem)] text-balance">
            Langit indah mudah hilang <span className="text-fern">dan sulit dikembalikan.</span>
          </p>
          <QuizLink className="mt-10 h-14 bg-ink pr-7 pl-5 text-[1rem] text-paper-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_14px_30px_-12px_rgba(28,42,34,0.6)] md:mt-12" />
        </div>
      </div>
    </section>
  );
}
