/**
 * Seluruh angka di website berasal dari laporan
 * "Studi Kelayakan Destinasi Astrowisata" (AS3106 × AS3107).
 * Ubah nilai di file ini bila laporan direvisi. Semua komponen membaca dari sini.
 */

export type SiteId = "rk" | "ruteng";

export const sites = {
  rk: {
    id: "rk" as const,
    name: "Ranu Kumbolo",
    region: "Taman Nasional Bromo Tengger Semeru, Jawa Timur",
    role: "Kawasan studi utama",
    lat: -8.04633,
    lon: 112.92328,
    elevation: 2461,
    note:
      "Danau di cekungan pegunungan yang hanya bisa dicapai dengan berjalan kaki lewat jalur pendakian Semeru dari Desa Ranupani.",
    image: "/images/hero-dusk.jpg",
  },
  ruteng: {
    id: "ruteng" as const,
    name: "TWA Ruteng",
    region: "Manggarai, Nusa Tenggara Timur",
    role: "Kawasan pembanding",
    lat: -8.60865,
    lon: 120.46525,
    elevation: 1157,
    note:
      "Hutan pegunungan seluas sekitar 32.245 ha di Flores. Titik sampelnya berada dekat permukiman Kota Ruteng.",
    image: "/images/ruteng.jpg",
  },
};

/** Hasil Light Pollution Map (lapisan Sky Brightness, NASA Black Marble 2.0). */
export const lpm = {
  rk: {
    epoch: "2025",
    sqm: 21.47,
    bortle: "4",
    bortleNote: "Kelas 4",
    bTotal: 0.279, // mcd/m²
    bArtif: 108, // µcd/m²
    ratio: 0.632,
    growth: 4.92, // %/tahun
    skyglow: "Cincin skyglow dari hampir semua arah",
    sources: [
      { label: "Malang–Batu", dir: "Barat", angle: 270 },
      { label: "Pasuruan–Probolinggo", dir: "Utara", angle: 0 },
      { label: "Lumajang", dir: "Tenggara", angle: 135 },
    ],
  },
  ruteng: {
    epoch: "2012 (estimasi 2025)",
    sqm: 21.71,
    sqm2025: 21.44,
    bortle: "3 → 4",
    bortleNote: "Kelas 3 (2012), estimasi kelas 4 (2025)",
    bTotal: 0.223,
    bArtif: 51.9,
    ratio: 0.303,
    growth: 7.16,
    skyglow: "Kubah cahaya terisolasi ke satu arah",
    sources: [{ label: "Kota Ruteng", dir: "arah kota", angle: 200 }],
  },
};

/**
 * Kurva timeline SQM zenit 2012–2025.
 * Dibaca dari grafik Light Pollution Map pada laporan (ketelitian ±0,01).
 */
export const timeline: Record<SiteId, { year: number; sqm: number }[]> = {
  rk: [
    [2012, 21.67], [2013, 21.66], [2014, 21.61], [2015, 21.625], [2016, 21.665],
    [2017, 21.66], [2018, 21.6], [2019, 21.58], [2020, 21.58], [2021, 21.56],
    [2022, 21.54], [2023, 21.475], [2024, 21.475], [2025, 21.47],
  ].map(([year, sqm]) => ({ year, sqm })),
  ruteng: [
    [2012, 21.7], [2013, 21.68], [2014, 21.66], [2015, 21.66], [2016, 21.68],
    [2017, 21.67], [2018, 21.6], [2019, 21.6], [2020, 21.57], [2021, 21.5],
    [2022, 21.48], [2023, 21.42], [2024, 21.42], [2025, 21.44],
  ].map(([year, sqm]) => ({ year, sqm })),
};

/** Skala Bortle. SQM mengikuti ambang Light Pollution Map, NELM mengikuti Bortle (2001). */
export const bortle = [
  { cls: 1, name: "Langit gelap sempurna", sqm: "≥ 21,99", nelm: "7,6–8,0", nelmMid: 7.8, mw: "Bima Sakti berstruktur jelas sampai membentuk bayangan", glow: 0 },
  { cls: 2, name: "Langit gelap alami", sqm: "21,89–21,99", nelm: "7,1–7,5", nelmMid: 7.3, mw: "Bima Sakti tampak berurat seperti marmer", glow: 0.03 },
  { cls: 3, name: "Langit pedesaan", sqm: "21,69–21,89", nelm: "6,6–7,0", nelmMid: 6.8, mw: "Bima Sakti masih kaya detail", glow: 0.1 },
  { cls: 4, name: "Transisi pedesaan", sqm: "20,49–21,69", nelm: "6,1–6,5", nelmMid: 6.3, mw: "Bima Sakti jelas di atas kepala, memudar di dekat cakrawala", glow: 0.22 },
  { cls: 5, name: "Pinggiran kota", sqm: "19,50–20,49", nelm: "5,6–6,0", nelmMid: 5.8, mw: "Bima Sakti samar dan pucat", glow: 0.38 },
  { cls: 6, name: "Pinggiran kota terang", sqm: "18,94–19,50", nelm: "5,1–5,5", nelmMid: 5.3, mw: "Bima Sakti hanya terlihat di zenit", glow: 0.55 },
  { cls: 7, name: "Transisi kota", sqm: "18,38–18,94", nelm: "4,6–5,0", nelmMid: 4.8, mw: "Bima Sakti tidak terlihat", glow: 0.7 },
  { cls: 8, name: "Langit kota", sqm: "17,80–18,38", nelm: "4,1–4,5", nelmMid: 4.3, mw: "Hanya bintang terang yang tersisa", glow: 0.84 },
  { cls: 9, name: "Pusat kota", sqm: "< 17,80", nelm: "≤ 4,0", nelmMid: 3.9, mw: "Langit pucat, hanya Bulan dan planet", glow: 1 },
];

/** Globe at Night 2020–2025 (124.105 observasi global, 1.615 dari Indonesia). */
export const gan = {
  global: 124105,
  indonesia: 1615,
  rk: {
    r25: { n: 3, valid: 3, zero: 0, mean: 3.33, median: 3, range: "2–5" },
    r50: { n: 13, valid: 6, zero: 7, mean: 2.67, median: 2.5, range: "1–5" },
    expectedNelm: "6,1–6,5",
    gap: "≈ 2,8–3,4 magnitudo",
    /** Jarak dan LM sesuai laporan. Arah titik bersifat ilustratif kecuali 7 nilai nol (sisi barat). */
    points: [
      { km: 10.7, lm: 5, angle: 40 },
      { km: 24.3, lm: 3, angle: 120 },
      { km: 24.3, lm: 2, angle: 128 },
      { km: 34, lm: 1, angle: 320 },
      { km: 40, lm: 2, angle: 340 },
      { km: 45, lm: 3, angle: 15 },
      { km: 33, lm: 0, angle: 250 },
      { km: 35, lm: 0, angle: 262 },
      { km: 37, lm: 0, angle: 275 },
      { km: 39, lm: 0, angle: 255 },
      { km: 41, lm: 0, angle: 285 },
      { km: 43, lm: 0, angle: 268 },
      { km: 44, lm: 0, angle: 292 },
    ],
  },
  ruteng: { radius: 150, nearestKm: 173, nearestName: "Magepanda", nusaTenggara: 16 },
  reasons: [
    { title: "Lokasinya berbeda", body: "Tidak ada observasi di Ranu Kumbolo. Pengamatan terdekat berjarak 10–45 km, di ketinggian 50–1.100 m dan dekat permukiman, sedangkan titik satelit berada di 2.461 mdpl." },
    { title: "Hubungannya tidak linear", body: "Kemampuan mata menangkap bintang juga bergantung pada transparansi atmosfer dan penglihatan tiap pengamat (Cinzano dkk., 2001)." },
    { title: "Kondisi pengamatan", body: "Nilai LM dipengaruhi fase Bulan, awan tipis, dan adaptasi gelap. Model satelit menggambarkan malam tanpa Bulan di arah zenit." },
    { title: "Sampelnya kecil", body: "Hanya ada 3–6 nilai LM yang valid, dan 7 nilai LM = 0 tidak dapat ditafsirkan." },
  ],
};

/** Konstanta proyeksi (subbab 4.4). */
export const projection = {
  baseYear: 2025,
  bArtif2025: 108, // µcd/m²
  bNatural: 171, // µcd/m² (0,171 mcd/m²)
  growth: 0.0492,
};

export const attractions = [
  { key: "galaksi", title: "Pusat galaksi setinggi 69°", body: "Di lintang 8° LS, inti Bima Sakti melintas tinggi di langit selama musim kemarau.", image: "/images/card-galaksi.jpg" },
  { key: "danau", title: "Langit di permukaan danau", body: "Pada malam tanpa angin, Ranu Kumbolo memantulkan bintang seperti cermin.", image: "/images/night-milkyway-m.jpg" },
  { key: "meteor", title: "Hujan meteor musim kemarau", body: "Eta Aquariid dan Delta Aquariid Selatan jatuh pada bulan-bulan yang sama dengan musim pendakian.", image: "/images/card-meteor.jpg" },
  { key: "embun", title: "Embun beku di puncak kemarau", body: "Ranupani dan Ranu Kumbolo rutin diselimuti frost saat malam paling dingin dan paling cerah.", image: "/images/card-embun.jpg" },
  { key: "kalender", title: "Kalender langit Tengger", body: "Kalender lunisolar Tengger menentukan Yadnya Kasada saat purnama dan Unan-unan setiap lima tahun.", image: "/images/card-kalender.jpg" },
];

export const constraints = [
  { title: "Hanya jalan kaki", body: "Ranu Kumbolo dicapai lewat jalur pendakian Semeru dari Ranupani." },
  { title: "Kuota 200 orang per hari", body: "Durasi 2 hari 1 malam dengan batas akhir di Ranu Kumbolo." },
  { title: "Pemandu wajib", body: "Setiap rombongan didampingi pemandu terdaftar (PPGST)." },
  { title: "Jalur bisa ditutup", body: "Penutupan sementara dilakukan untuk cuaca atau keperluan adat Desa Ranupani." },
  { title: "Hanya tenda", body: "Belum ada akomodasi lain di lokasi." },
  { title: "Dingin ekstrem dan Semeru", body: "Risiko utama adalah hipotermia dan aktivitas vulkanik." },
];

/**
 * Matriks kelayakan (Tabel 4.4). Skor 1–5, bobot dalam persen.
 * Catatan laporan: skor masih usulan berbasis data sekunder dan perlu disepakati kelompok.
 */
export const criteria = [
  { key: "musim", name: "Kondisi musim tahunan", weight: 10, group: "lingkungan", rk: 3, ruteng: 3, basis: "Ranu Kumbolo: iklim regional basah, skor sementara. Ruteng: 3 bulan kering." },
  { key: "cuaca", name: "Kondisi cuaca harian", weight: 8, group: "lingkungan", rk: 3, ruteng: 2, basis: "Malam kemarau cerah di Ranu Kumbolo. Ruteng: 174 hari hujan per tahun." },
  { key: "akses", name: "Akses", weight: 8, group: "operasional", rk: 2, ruteng: 4, basis: "Jalan kaki berkuota, dibanding jalan raya Trans Flores." },
  { key: "cahaya", name: "Polusi cahaya", weight: 15, group: "lingkungan", rk: 3, ruteng: 3, basis: "SQM 21,47 dibanding ≈ 21,44 (titik Ruteng dekat kota)." },
  { key: "udara", name: "Polusi udara", weight: 7, group: "lingkungan", rk: 4, ruteng: 4, basis: "Keduanya jauh dari kawasan industri." },
  { key: "langit", name: "Keterbukaan langit", weight: 10, group: "lingkungan", rk: 3, ruteng: 4, basis: "Skyglow dari banyak arah, dibanding dari satu arah." },
  { key: "kontur", name: "Kontur tanah", weight: 5, group: "operasional", rk: 4, ruteng: 3, basis: "Tepi danau datar, dibanding lereng curam." },
  { key: "pemandu", name: "Pemandu berpengetahuan astronomi", weight: 7, group: "operasional", rk: 2, ruteng: 1, basis: "PPGST belum terlatih astronomi. Ruteng belum punya sistem pemandu." },
  { key: "budaya", name: "Budaya masyarakat setempat", weight: 5, group: "operasional", rk: 4, ruteng: 3, basis: "Kalender Tengger, dibanding kaitan langit Manggarai yang belum terdokumentasi." },
  { key: "inap", name: "Fasilitas penginapan", weight: 7, group: "operasional", rk: 2, ruteng: 3, basis: "Tenda, dibanding penginapan di Kota Ruteng." },
  { key: "fasilitas", name: "Fasilitas pendukung wisata", weight: 8, group: "operasional", rk: 2, ruteng: 3, basis: "Terbatas, dibanding dekat layanan kota." },
  { key: "aman", name: "Keamanan dan keselamatan", weight: 10, group: "operasional", rk: 3, ruteng: 4, basis: "Hipotermia dan vulkanik, dibanding dekat jalan dan layanan kesehatan." },
] as const;

export type CriterionKey = (typeof criteria)[number]["key"];

/** Skenario "bagaimana jika" yang dibahas di subbab 4.7. */
export const scenarios = [
  { id: "pemandu", site: "rk" as SiteId, label: "Latih pemandu PPGST dalam interpretasi astronomi", key: "pemandu" as CriterionKey, to: 4 },
  { id: "fasilitas", site: "rk" as SiteId, label: "Sediakan fasilitas pengamatan sederhana", key: "fasilitas" as CriterionKey, to: 3 },
  { id: "titik", site: "ruteng" as SiteId, label: "Ukur dari titik yang lebih jauh dari kota", key: "cahaya" as CriterionKey, to: 4 },
];

export const categories = [
  { min: 4, label: "Sangat layak" },
  { min: 3, label: "Layak" },
  { min: 2, label: "Layak bersyarat" },
  { min: 0, label: "Belum layak" },
];

export const zones = [
  {
    id: "inti",
    name: "Zona inti",
    where: "Danau dan area kemah",
    rules: [
      "Tanpa lampu luar ruang permanen",
      "Hanya senter merah atau redup yang diarahkan ke bawah",
      "Lampu terang dibatasi setelah pukul 20.00",
      "Pengecualian untuk keselamatan, medis, dan darurat",
    ],
  },
  {
    id: "penyangga",
    name: "Zona penyangga",
    where: "Jalur pendakian dan Desa Ranupani",
    rules: [
      "Lampu tertutup penuh, tidak memancar ke atas",
      "Warna hangat dan seperlunya",
      "Memakai pengatur waktu",
    ],
  },
  {
    id: "luar",
    name: "Zona luar",
    where: "Kota dan kabupaten sekitar",
    rules: ["Advokasi regulasi penerangan jalan umum dan reklame"],
  },
];

export const supportSteps = [
  { title: "Pantau langitnya", body: "Pasang stasiun SQM permanen dan ajak pendaki serta PPGST melapor ke Globe at Night, termasuk di Ruteng." },
  { title: "Latih pemandunya", body: "Pelatihan interpretasi astronomi bagi pemandu lokal." },
  { title: "Kemas cerita langit Tengger", body: "Etnoastronomi dikembangkan bersama tokoh adat, sesuai aturan adat." },
  { title: "Tuju status dunia", body: "Dalam jangka panjang, jajaki status International Dark Sky Park atau Reserve untuk TNBTS." },
];

export const recommendations = [
  {
    id: "pengelola",
    who: "Pengelola",
    full: "Balai Besar TNBTS",
    items: ["Menetapkan aturan cahaya di zona inti", "Melatih PPGST dalam interpretasi astronomi", "Memasang stasiun SQM"],
  },
  {
    id: "pemda",
    who: "Pemerintah daerah",
    full: "Kabupaten dan kota sekitar TNBTS",
    items: ["Menyusun regulasi penerangan jalan umum yang ramah langit gelap", "Mendukung retrofit lampu di Ranupani"],
  },
  {
    id: "warga",
    who: "Masyarakat",
    full: "Masyarakat Tengger Ranupani",
    items: ["Mengembangkan paket astrowisata berbasis desa", "Mengemas etnoastronomi Tengger sesuai aturan adat"],
  },
  {
    id: "riset",
    who: "Studi lanjutan",
    full: "Peneliti dan mahasiswa",
    items: [
      "Mengukur SQM langsung di lokasi",
      "Memakai data tutupan awan bulanan",
      "Survei ekologi dampak ALAN",
      "Kuesioner pasar kepada pendaki",
      "Pengamatan di TWA Ruteng",
    ],
  },
];

export const market = {
  bromoH1_2025: 321732,
  domestic: 309564,
  foreign: 12168,
  bromo2023: 368507,
  quotaPerDay: 200,
  theoreticalYear: 73000,
};

export const methodSteps = [
  "Rumusan masalah dan tujuan studi",
  "Penetapan lokasi, kriteria, dan sumber data",
  "Pengumpulan dan pemeriksaan cakupan data",
  "Evaluasi lingkungan (kualitas langit, dampak ekologis) dan penilaian astrowisata (potensi, kesiapan destinasi)",
  "Integrasi dalam matriks kelayakan",
  "Penilaian kelayakan destinasi",
  "Rekomendasi pengembangan dan mitigasi polusi cahaya",
];

export const limitations = [
  "Nilai Light Pollution Map adalah estimasi model, bukan pengukuran langsung di lapangan.",
  "Kedua kawasan dibaca pada epok berbeda, sehingga nilai Ruteng 2025 diestimasi dari kurva tren.",
  "Globe at Night bersifat subjektif dan jumlah observasinya kecil, sehingga tidak mendukung inferensi statistik.",
  "Setiap kawasan hanya diwakili satu titik sampel.",
  "Dampak ALAN pada satwa dikaji lewat pustaka, tanpa pengukuran biologis langsung.",
  "Kelayakan ekonomi dinilai secara indikatif, bukan analisis finansial terperinci.",
];
