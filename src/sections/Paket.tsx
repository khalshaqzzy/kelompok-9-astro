"use client";

import { motion } from "motion/react";
import { Img } from "@/components/Img";
import { Kicker } from "@/components/ui";
import { market } from "@/data/study";

const journey = [
  { place: "Desa Ranupani", what: "Basecamp. Rombongan berkumpul dan berangkat bersama pemandu PPGST terlatih." },
  { place: "Jalur pendakian", what: "Berjalan kaki menuju Ranu Kumbolo, pintu masuk satu-satunya." },
  { place: "Malam di Ranu Kumbolo", what: "Pengenalan langit, lokakarya astrofotografi, dan cerita langit Tengger bersama komunitas adat." },
  { place: "Kembali ke Ranupani", what: "Pendapatan mengalir ke pemandu, porter, dan homestay tanpa menambah jumlah pengunjung." },
];

const segments = [
  { name: "Pendaki", note: "Wisatawan pelengkap, segmen utama", main: true },
  { name: "Stargazer aktif dan astrofotografer", note: "Segmen terbesar di Dark Sky Reserve Alqueva", main: true },
  { name: "Komunitas astronomi amatir", note: "Segmen sekunder", main: false },
  { name: "Wisatawan mancanegara minat khusus", note: "Segmen sekunder", main: false },
];

function Quota() {
  return (
    <div className="panel-night rounded-[28px] p-5 md:p-7">
      <p className="t-small text-night-muted">Kuota harian pendakian</p>
      <p className="t-display t-num mt-2 text-[3.4rem]">200 orang</p>
      <div className="mt-5 grid grid-cols-20 gap-[5px]" aria-hidden>
        {Array.from({ length: 200 }, (_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.006, type: "spring", stiffness: 400, damping: 20 }}
            className="aspect-square rounded-full bg-star/70"
          />
        ))}
      </div>
      <p className="t-body mt-5 text-[0.98rem] text-star-2">
        Batas teoretisnya {market.theoreticalYear.toLocaleString("id-ID")} orang per tahun bila jalur dibuka 365 hari. Ini bukan proyeksi kunjungan, karena belum memperhitungkan penutupan jalur dan permintaan nyata.
      </p>
    </div>
  );
}

export function Paket() {
  return (
    <section id="paket" data-section="paket" data-theme="night" className="night relative bg-night pb-28 text-star md:pb-40">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[32px] ring-1 ring-white/10">
          <div className="absolute inset-0 bg-night-3">
            <Img src="/images/ranupani.jpg" alt="Desa Ranupani dan danau Ranu Pane" className="absolute inset-0 size-full object-cover object-[50%_75%]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/10 md:bg-gradient-to-r md:from-night md:via-night/80 md:to-night/45" />
          <div className="relative grid gap-8 p-6 pt-56 md:grid-cols-[1.1fr_1fr] md:p-12 md:pt-12">
            <div>
              <Kicker>Usulan produk</Kicker>
              <h2 className="t-h2">Paket Malam Langit Semeru</h2>
              <p className="t-lead mt-4 max-w-md text-star-2">
                Dua hari satu malam, pada musim kemarau sekitar Bulan baru. Strateginya nilai tinggi dengan volume rendah, karena akses dan kuota memang terbatas.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["2 hari 1 malam", "Musim kemarau", "Sekitar Bulan baru", "Basecamp Ranupani"].map((t) => (
                  <span key={t} className="rounded-full bg-white/10 px-3 py-1.5 text-[0.82rem] font-medium ring-1 ring-white/15 backdrop-blur">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <ol className="relative">
              <span aria-hidden className="absolute top-3 bottom-3 left-[15px] w-px bg-gradient-to-b from-sun via-sky to-moss opacity-60" />
              {journey.map((j, i) => (
                <motion.li
                  key={j.place}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                  className="relative flex gap-4 pb-6 last:pb-0"
                >
                  <span className="t-num relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-night text-[0.8rem] font-medium text-star ring-1 ring-white/25">
                    {i + 1}
                  </span>
                  <span className="pt-1">
                    <span className="block text-[1.05rem] font-medium tracking-[-0.015em]">{j.place}</span>
                    <span className="t-body block text-[0.95rem] leading-snug text-star-2">{j.what}</span>
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1.15fr] md:gap-5">
          <Quota />
          <div className="panel-night rounded-[28px] p-5 md:p-7">
            <p className="t-small text-night-muted">Pasar yang sudah ada di depan pintu</p>
            <p className="t-display t-num mt-2 text-[3.4rem]">{Math.round(market.bromoH1_2025 / 1000)} ribu+</p>
            <p className="t-small text-star-2">
              kunjungan ke Gunung Bromo pada semester I 2025: {market.domestic.toLocaleString("id-ID")} wisatawan nusantara dan {market.foreign.toLocaleString("id-ID")} mancanegara. Semeru adalah tujuan terpopuler kedua di TNBTS.
            </p>
            <h3 className="mt-7 text-[1.02rem] font-medium tracking-[-0.015em]">Siapa yang disasar</h3>
            <ul className="mt-3 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {segments.map((s) => (
                <li key={s.name} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="text-[0.95rem] font-medium tracking-[-0.01em]">{s.name}</span>
                  <span className={`t-small sm:text-right ${s.main ? "text-sky" : "text-night-muted"}`}>{s.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
