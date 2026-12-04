/** Identitas kelompok dan teks umum. Anggota diurutkan sesuai daftar kelas. */
export const site = {
  title: "Malam Langit Semeru",
  subtitle: "Studi Kelayakan Astrowisata Ranu Kumbolo",
  group: "Kelompok 9",
  course: "AS3106 Astronomi dan Lingkungan × AS3107 Astrowisata",
  campus: "Institut Teknologi Bandung",
  term: "Semester 1 2026/2027",
  quizUrl: "https://wayground.com/join?gc=29659595",
  members: [
    { name: "Putu Agustya Dharma", nim: "10324033" },
    { name: "Mohamad Dimas Raditya", nim: "10523005" },
    { name: "Novri Yani Safitri", nim: "11423035" },
    { name: "Syifa Alya Putri", nim: "13623047" },
    { name: "Deswita Amanda Putri", nim: "15424037" },
    { name: "Nurul Na'im Natifah", nim: "18223106" },
    { name: "Marsya Gadi Priyatna", nim: "10324048" },
    { name: "Rajendra Aryasuta", nim: "10323025" },
    { name: "Irene Wardhani Ichsan", nim: "12923019" },
    { name: "M Khalfani Shaquille Indrajaya", nim: "18223104" },
  ],
};

export const sections = [
  { id: "awal", label: "Awal", theme: "paper" },
  { id: "senja", label: "Mengapa langit gelap", theme: "night" },
  { id: "kawasan", label: "Dua kawasan", theme: "night" },
  { id: "membaca", label: "Membaca langit", theme: "night" },
  { id: "data", label: "Data satelit", theme: "night" },
  { id: "warga", label: "Pengamatan warga", theme: "night" },
  { id: "proyeksi", label: "Satu dekade lagi", theme: "night" },
  { id: "satwa", label: "Satwa malam", theme: "night" },
  { id: "potensi", label: "Daya tarik", theme: "night" },
  { id: "paket", label: "Paket wisata", theme: "night" },
  { id: "kelayakan", label: "Kelayakan", theme: "paper" },
  { id: "mitigasi", label: "Menjaga langit", theme: "paper" },
  { id: "saran", label: "Kesimpulan", theme: "paper" },
] as const;
