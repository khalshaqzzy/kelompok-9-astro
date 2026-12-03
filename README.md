# Malam Langit Semeru

Situs pameran untuk studi kelayakan astrowisata Ranu Kumbolo (Kelompok 9). Dibangun dengan Next.js (ekspor statis), Tailwind CSS, Motion, dan Lenis.

## Menjalankan secara lokal

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # hasil statis di folder out/
```

## Deploy ke Vercel

1. Buka [vercel.com/new](https://vercel.com/new), lalu impor repo `khalshaqzzy/kelompok-9-astro`.
2. Biarkan pengaturan bawaan. Vercel mengenali Next.js dan menjalankan `pnpm build`. Konfigurasi tambahan sudah ada di `vercel.json`.
3. Jika memakai domain sendiri, tambahkan variabel lingkungan `NEXT_PUBLIC_SITE_URL` (misalnya `https://langit-semeru.id`), supaya pratinjau tautan memakai alamat itu.
4. Klik Deploy. Setiap push ke `main` akan men-deploy ulang secara otomatis.

Setelah URL produksi ada, buat QR code dari URL tersebut untuk poster pameran.

## Mengubah data

- Data studi: `src/data/study.ts`
- Identitas kelompok dan anggota: `src/data/site.ts`
- Daftar pustaka: `src/data/references.ts`
- Kredit gambar: `public/images/credits.json`
