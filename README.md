# Handycam Hi8 & VHS Studio

Simulator camcorder retro (Hi8 / VHS / MiniDV) dengan **kamera real-time**, efek analog, dan rekam video langsung di browser. Ramah HP dan bisa dipasang ke layar utama (PWA).

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, lalu unggah semua isi folder ini (branch `main`).
2. Buka **Settings → Pages → Build and deployment → Source** dan pilih **GitHub Actions**.
3. Setiap `push` ke `main`, GitHub otomatis membangun dan men-deploy situs.
4. Alamat situs: `https://USERNAME.github.io/NAMA-REPO/` (HTTPS, jadi kamera bisa dipakai).

Command line:

```bash
git init -b main
git add .
git commit -m "Handycam Hi8 & VHS Studio"
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

## Jalankan lokal

```bash
npm install
npm run build
npm run serve   # buka http://localhost:8080
```

`localhost` dianggap aman oleh browser, jadi kamera tetap bisa dicoba.

## Pasang di HP

- **Android (Chrome):** menu ⋮ → *Install app* / *Tambahkan ke layar utama*.
- **iPhone (Safari):** tombol Bagikan → *Add to Home Screen*.

## Struktur

| File | Fungsi |
|---|---|
| `index.html` | Aplikasi (UI + logika) |
| `tailwind.config.js`, `src/input.css` | Konfigurasi Tailwind (dikompilasi saat build) |
| `scripts/build.mjs` | Membuat folder `dist/` |
| `manifest.webmanifest`, `sw.js`, `icons/` | PWA |
| `.github/workflows/deploy.yml` | Deploy otomatis ke GitHub Pages |

## Catatan

- Kamera dan mikrofon membutuhkan **HTTPS** atau `localhost`.
- Font VT323/Inter dimuat dari Google Fonts; tanpa internet, tampilan memakai font cadangan.
- Format rekaman MOV/MP4 bergantung dukungan browser. Jika tidak ada, hasil disimpan sebagai `.webm`.
