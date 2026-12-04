"use client";

import { motion } from "motion/react";
import { Mark } from "@/components/Nav";
import { scrollToId } from "@/components/SmoothScroll";
import { StarField } from "@/components/StarField";
import { Disclosure } from "@/components/ui";
import credits from "../../public/images/credits.json";
import { references } from "@/data/references";
import { site } from "@/data/site";
import { limitations, methodSteps } from "@/data/study";

const dataSources = [
  { name: "Light Pollution Map", note: "SQM, kecerlangan, dan grafik tren" },
  { name: "Globe at Night", note: "Pengamatan warga dalam radius 25, 50, dan 150 km" },
  { name: "Balai Besar TNBTS", note: "Pengumuman resmi pendakian 2025–2026" },
  { name: "Pustaka ilmiah", note: "Skyglow, ALAN, dan astrowisata" },
];

function Linkify({ url }: { url: string }) {
  const label = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="break-all text-sky/90 underline decoration-sky/30 underline-offset-2 hover:decoration-sky"
    >
      {label}
    </a>
  );
}

export function Footer() {
  return (
    <footer data-theme="night" className="night relative overflow-hidden bg-night text-star">
      <div aria-hidden className="h-40 bg-[linear-gradient(180deg,#e8ece3_0%,#a9bcb8_30%,#3d5a63_65%,#0a1a22_100%)] md:h-56" />
      <div
        className="pointer-events-none absolute inset-x-0 top-40 h-[520px] opacity-80 [mask-image:linear-gradient(to_bottom,transparent,black_35%)] md:top-56"
        aria-hidden
      >
        <StarField limitingMag={6.4} glow={0.05} milkyWay={0.35} count={900} seed={41} transparent />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-night/30 to-night" />
      </div>

      <div className="wrap relative pt-10 pb-10 md:pt-16">
        <div className="max-w-3xl">
          <Mark className="size-9 text-star" />
          <p className="t-display mt-6 text-[clamp(2.4rem,8vw,5rem)]">{site.title}</p>
          <p className="t-lead mt-3 text-star-2">{site.subtitle}</p>
        </div>

        <div className="mt-14">
          <h2 className="t-small mb-4 font-medium text-sky">Tim penyusun</h2>
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-5">
            {site.members.map((m, i) => (
              <motion.li
                key={`${m.name}-${i}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.52 }}
                className="rounded-2xl bg-white/[0.04] p-3.5 ring-1 ring-white/[0.06]"
              >
                <p className="text-[0.95rem] font-medium tracking-[-0.01em]">{m.name}</p>
                <p className="t-num t-small text-night-muted">{m.nim}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-x-12 md:grid-cols-2">
          <div>
            <Disclosure title="Metodologi">
              <ol className="space-y-2.5">
                {methodSteps.map((s, i) => (
                  <li key={s} className="flex gap-3 text-[0.95rem] leading-snug text-star-2">
                    <span className="t-num grid size-6 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[0.75rem] text-star">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{s}</span>
                  </li>
                ))}
              </ol>
            </Disclosure>
            <Disclosure title="Sumber data">
              <ul className="space-y-2.5">
                {dataSources.map((d) => (
                  <li key={d.name} className="text-[0.95rem] leading-snug">
                    <span className="font-medium text-star">{d.name}</span>
                    <span className="block text-star-2">{d.note}</span>
                  </li>
                ))}
              </ul>
            </Disclosure>
            <Disclosure title="Keterbatasan studi">
              <ul className="space-y-2 text-[0.95rem] leading-snug text-star-2">
                {limitations.map((l) => (
                  <li key={l} className="flex gap-3">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-night-muted" />
                    {l}
                  </li>
                ))}
              </ul>
            </Disclosure>
          </div>
          <div>
            <Disclosure title={`Daftar pustaka (${references.length})`}>
              <ol className="no-scrollbar max-h-[60svh] space-y-3 overflow-y-auto pr-1" data-lenis-prevent>
                {references.map((r) => (
                  <li key={r.text} className="text-[0.85rem] leading-relaxed text-star-2">
                    {r.text} {r.url && <Linkify url={r.url} />}
                  </li>
                ))}
              </ol>
            </Disclosure>
            <Disclosure title="Kredit foto dan ilustrasi">
              <ul className="space-y-3">
                {credits.map((c) => (
                  <li key={c.file} className="text-[0.85rem] leading-relaxed text-star-2">
                    <span className="font-medium text-star">{c.title}</span>
                    <span className="block">
                      {c.author}
                      {c.license ? `, ${c.license.replace(/\s*\(.*\)$/, "")}` : ""}
                      {c.source?.startsWith("http") && (
                        <>
                          {", "}
                          <a
                            href={c.source}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sky/90 underline decoration-sky/30 underline-offset-2"
                          >
                            sumber
                          </a>
                        </>
                      )}
                    </span>
                    {c.modifications && <span className="block text-night-muted">{c.modifications}</span>}
                  </li>
                ))}
                <li className="text-[0.85rem] leading-relaxed text-star-2">
                  <span className="font-medium text-star">Ilustrasi cat air</span>
                  <span className="block">
                    Dibuat dengan AI untuk {site.group}, mengikuti palet lukisan pakis dan bunga milik kelompok.
                  </span>
                </li>
              </ul>
            </Disclosure>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-white/[0.08] pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.8rem] text-night-muted">{site.group}</p>
          <button
            onClick={() => scrollToId("awal")}
            className="self-start rounded-full bg-white/[0.06] px-4 py-2.5 text-[0.88rem] font-medium ring-1 ring-white/10 transition-colors hover:bg-white/10"
          >
            Kembali ke atas
          </button>
        </div>
      </div>
    </footer>
  );
}
