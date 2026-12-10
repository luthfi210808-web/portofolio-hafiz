# Portfolio Hafiz Ikhsan Maulanna

Website portfolio bertema Formula 1. HTML, CSS, dan JavaScript murni, tanpa backend.

## Struktur
- `index.html`: isi semua section
- `css/style.css`: warna ada di bagian `:root` dan `[data-theme=dark]`
- `js/script.js`: logika interaksi; ganti email di variabel `EMAIL`
- `assets/images/profile.jpg`: foto profil (rasio 4:5). Jika belum ada, tampil inisial
- `assets/cv/CV-Hafiz-Ikhsan-Maulanna.pdf`: taruh CV dengan nama persis ini

## Menjalankan lokal
1. Buka folder di VS Code.
2. Pasang ekstensi Live Server, klik kanan `index.html`, pilih Open with Live Server.

## Yang perlu diganti
- Email di `js/script.js` dan tautan sosial media (cari `instagram.com`, `github.com`, `linkedin.com` di `index.html`).
- Projects dan Experience berisi contoh. Ganti dengan data asli, hapus yang belum ada.
- Level skill: atribut `data-level` (0-100) di section Skills.
- Angka statistik: atribut `data-count` di Hero.
- Nomor racing di hero: teks `07` pada `.bignum`.
- Kategori proyek: `data-cat` bernilai `web`, `net`, atau `other`.

## Deploy ke Vercel
**Lewat GitHub**
1. Upload folder ke repository GitHub.
2. Buka vercel.com, login, klik Add New, lalu Project.
3. Pilih repository, biarkan Framework Preset ke Other, klik Deploy.

**Lewat CLI**
```
npm i -g vercel
cd portfolio
vercel
```

## Catatan
Font dan ikon dimuat dari internet (Google Fonts dan Lucide), jadi butuh koneksi saat dibuka.
