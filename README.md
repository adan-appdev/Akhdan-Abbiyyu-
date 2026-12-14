# Portfolio Akhdan Abbiyyu Adrianto

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion.

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # versi produksi
```

## Deploy

Upload folder ini ke repository GitHub, lalu impor di Vercel. Setelah dapat domain,
isi `siteUrl` di `src/data/profile.ts` (untuk SEO), lalu push lagi.

## Yang perlu Anda isi

| Isi | Lokasi |
|---|---|
| Logo | `public/images/logo.png` (restart/build ulang setelahnya) |
| Foto profil, foto About, CV | `src/data/profile.ts` (`photo`, `aboutPhoto`, `cvUrl`) |
| WhatsApp, email, LinkedIn, Instagram | `src/data/contact.ts` |
| Tahun sekolah, pendidikan sebelumnya | `src/data/education.ts` |
| Project, desain, video | `src/data/projects.ts` |
| Kegiatan | `src/data/activities.ts` |
| Sertifikat dan prestasi | `src/data/achievements.ts` |

File ditaruh di `public/`, lalu path-nya ditulis tanpa kata `public`,
contoh `/images/projects/web/smart-urban-cover.png`.

- **Project baru:** tambahkan objek di `projects` dengan `slug` unik.
- **Mengisi slot kosong:** hapus `placeholder: true` (atau ganti `slot(...)` dengan objek lengkap),
  lalu isi data. Kartu akan bisa diklik dan punya halaman detail.
- **Video:** isi `videoUrl`, mis. `/videos/reel.mp4` (MP4 H.264 paling aman).
- **Kegiatan:** ganti `slot(...)` dengan objek lengkap tanpa `placeholder`.
