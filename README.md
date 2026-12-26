<div align="center">

# Portofolio Farrel Dava

**Situs portofolio yang mengajakmu menebak, lalu membuktikannya.**

[![Buka situs](https://img.shields.io/badge/Buka-farrelfz.github.io-1B2A6B?style=for-the-badge)](https://farrelfz.github.io)
[![Coba lab](https://img.shields.io/badge/Coba-Lab_Fisika-1DA5A5?style=for-the-badge)](https://farrelfz.github.io/laboratory/)

[![Deploy](https://github.com/farrelfz/farrelfz.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/farrelfz/farrelfz.github.io/actions/workflows/deploy.yml)
![React 18](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

<a href="https://farrelfz.github.io"><img src="docs/gambar/beranda.webp" alt="Beranda portofolio: tebakan lintasan bola dibandingkan dengan lintasan sebenarnya, lengkap dengan nama miskonsepsinya" width="900"></a>

</div>

Saya **Muhamad Farrel Dava Fauzan**, mahasiswa Pendidikan Fisika Universitas Negeri Jakarta. Saya meneliti mengapa siswa salah paham tentang fisika, lalu membangun perangkat lunak yang membantu mereka mengujinya sendiri. Situs ini bekerja dengan cara yang sama.

## Yang bisa dicoba

<table>
  <tr>
    <td width="50%"><a href="https://farrelfz.github.io/laboratory/"><img src="docs/gambar/lab.webp" alt="Lab proyektil membandingkan lintasan dengan dan tanpa hambatan udara"></a></td>
    <td width="50%"><a href="https://farrelfz.github.io/laboratory/"><img src="docs/gambar/kacau.webp" alt="Dua bandul ganda yang jejaknya sudah berbeda jauh"></a></td>
  </tr>
  <tr>
    <td valign="top"><b>Lab proyektil</b><br>Ubah kecepatan, sudut, massa, planet, dan hambatan udara. Percobaannya bisa dibagikan lewat tautan atau diunduh sebagai CSV.</td>
    <td valign="top"><b>Bandul ganda</b><br>Dua bandul dilepas dengan selisih sudut 1° atau lebih kecil. Sebentar saja, keduanya bergerak ke arah yang berbeda.</td>
  </tr>
</table>

- **Tebak lintasan.** Gambar jalur jatuhnya bola di beranda. Situs mengukur selisihnya dan menyebut nama miskonsepsi yang cocok dengan tebakanmu.
- **Cari dengan `Ctrl K`.** Lompat ke proyek, tulisan, atau perintah dari halaman mana pun.
- **CV siap cetak.** Halaman [`/cv`](https://farrelfz.github.io/cv/) diambil dari data yang sama dengan isi situs.
- **Sertifikat.** Sertifikat BNSP dan PPKD bisa dibuka sebagai PDF di halaman [Pengalaman](https://farrelfz.github.io/experience/).
- **Sitasi.** Salin karya dan publikasi dalam format BibTeX, APA, atau IEEE.
- **Angka yang jujur.** Bagian "Situs ini juga karya saya" mengukur kecepatan muat langsung di browsermu.

## Proyek di dalamnya

| Proyek | Isinya |
|---|---|
| [**FisikaSeru**](https://farrelfz.github.io/projects/fisikaseru/) | Laboratorium dan platform belajar fisika SMA, tayang di [fisikaseru.com](https://fisikaseru.com) |
| [**Conceptra**](https://farrelfz.github.io/projects/conceptra/) | Peta miskonsepsi fisika dari 17.755 artikel riset |
| [**PHYSION**](https://farrelfz.github.io/projects/physion/) | Asisten riset RAG yang menunjuk DOI sumbernya |
| [**Kok Bisa? Analytics**](https://farrelfz.github.io/projects/kok-bisa-analytics/) | Analisis 202.429 komentar YouTube tentang sains |
| [**ArenaFisikaSeru**](https://farrelfz.github.io/projects/arena-fisikaseru/) | Arena evaluasi fisika untuk siswa SMAN 78 Jakarta |
| [**Risenologi JAMS**](https://farrelfz.github.io/projects/risenologi-jams/) | Alur kerja redaksi jurnal ilmiah |

## Di balik layar

- **Fisikanya dihitung, bukan dianimasikan.** Gerak proyektil dan bandul ganda memakai integrasi Runge-Kutta orde 4 di [`physics.ts`](src/lib/physics.ts). Tesnya mencocokkan hasil dengan solusi analitik dan memeriksa kekekalan energi.
- **Setiap halaman punya HTML sendiri.** GitHub Pages tidak bisa mengalihkan rute, jadi plugin kecil di [`vite.config.ts`](vite.config.ts) membuat berkas, meta, `404.html`, dan `sitemap.xml` untuk tiap rute dari [`seo.ts`](src/data/seo.ts).
- **Satu sumber isi.** Hampir semua isi situs ada di [`portfolio.ts`](src/data/portfolio.ts), termasuk yang dipakai CV dan pencarian.
- **Ramah gerak dan tema.** Animasi mengikuti setelan "kurangi gerakan" di perangkat, dan ada tema terang serta gelap.

## Menjalankan di komputermu

```bash
git clone https://github.com/farrelfz/farrelfz.github.io.git
cd farrelfz.github.io
npm ci
npm run dev
```

Buka <http://localhost:8080>. Workflow deploy memakai Node.js 24. Tidak ada kunci API atau berkas `.env` yang perlu disiapkan.

| Perintah | Fungsi |
|---|---|
| `npm run check` | Menjalankan semua pemeriksaan di bawah sekaligus |
| `npm run typecheck` | Memeriksa tipe TypeScript |
| `npm run lint` | Memeriksa kerapian kode |
| `npm test` | Menguji mesin fisika, sitasi, dan metadata halaman |
| `npm run build` | Membuat situs ke `dist/` |
| `npm run preview` | Melihat hasil build |

Setiap push ke `main` melewati pemeriksaan yang sama sebelum tayang. Kalau satu saja gagal, situs yang tayang tidak berubah.

<details>
<summary><b>Susunan kode</b></summary>

```text
src/
├── pages/                 satu berkas per halaman
├── components/
│   ├── sections/          bagian halaman, termasuk lab dan peta riset
│   ├── layout/            navigasi, kerangka, dan footer
│   └── ui/                komponen dasar
├── data/
│   ├── portfolio.ts       isi situs
│   └── seo.ts             judul, deskripsi, dan daftar rute
├── lib/                   mesin fisika, sitasi, dan tesnya
└── hooks/                 tema terang dan gelap
public/                    gambar pratinjau dan pengalihan alamat lama
.github/workflows/         pemeriksaan dan deploy
```

Panduan lebih rinci: [PRODUCT.md](PRODUCT.md) untuk tujuan situs, [DESIGN.md](DESIGN.md) untuk warna dan huruf, [AGENTS.md](AGENTS.md) untuk aturan kode.

</details>

<details>
<summary><b>Pengalihan alamat lama</b></summary>

Tautan yang sudah dibagikan ke siswa tetap berfungsi lewat halaman pengalihan di `public/`.

| Alamat lama | Tujuan |
|---|---|
| `/HydroArena/` | `/ArenaFisikaseru/HydroArena/` |
| `/VectorArena/` | `/ArenaFisikaseru/VectorArena/` |
| `/labs-fisikaseru/` | `labs.fisikaseru.com` |

</details>

## Kontak

Terbuka untuk kolaborasi riset, proyek teknologi pendidikan, dan kegiatan edukasi sains.

[Situs](https://farrelfz.github.io/contact/) · [GitHub](https://github.com/farrelfz) · [Instagram](https://instagram.com/mfarreldavaf) · [X](https://x.com/mfarreldavaf)
