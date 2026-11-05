# Portfolio — Miskah Alfiyyah Kulsum

Revamp dari https://miskahalfiyyah.netlify.app/ — dibuat dengan Vue 3 + Tailwind CSS (Vite).

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil build ada di folder dist/
```

## Mengubah konten

Semua teks (profil, pengalaman kerja, pendidikan, skill, project) ada di
`src/data/portfolio.js`. Cari tulisan `TODO` untuk bagian yang masih placeholder.

Gambar disimpan di `public/assets/`. Untuk mengganti foto profil, timpa
`public/assets/myprofile.png` (disarankan persegi, minimal 300×300 px).

## Deploy ke Netlify

Konfigurasi sudah ada di `netlify.toml` (build: `npm run build`, publish: `dist`).

- **Lewat Git:** push project ini ke GitHub, lalu di Netlify pilih site lama →
  *Site configuration → Build & deploy → Link repository*.
- **Manual:** jalankan `npm run build`, lalu drag & drop folder `dist/` ke
  halaman *Deploys* site lama di Netlify. URL `miskahalfiyyah.netlify.app` tetap sama.
