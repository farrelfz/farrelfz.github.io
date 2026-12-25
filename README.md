# farrelfz.github.io

Portfolio pribadi **Muhamad Farrel Dava Fauzan** — Physics Education Researcher, EdTech Developer, AI for Education.

Situs: https://farrelfz.github.io/

Repo ini adalah **satu-satunya sumber** untuk portfolio: kode sumber sekaligus situs yang terbit.
Sebelumnya source code berada di repo terpisah (`science-explorer-portfolio`) dan hasil build
di-push ke repo ini. Sekarang keduanya digabung agar tidak ada duplikasi repositori.

## Stack

- Vite 6 + React 18 + TypeScript
- Tailwind CSS v4 (CSS-first) + shadcn/ui (base: Radix)
- framer-motion, react-router v7
- Font: Inter, Playfair Display, JetBrains Mono

## Struktur

```
.
├── index.html                  # entry Vite
├── src/
│   ├── components/             # layout (termasuk Layout.tsx), sections, ui
│   ├── pages/                  # route halaman (termasuk /cv)
│   ├── data/                   # konten (portfolio.ts) & metadata rute (seo.ts)
│   └── lib/                    # mesin fisika (physics.ts + tes), papan simulasi (stage.ts)
├── public/                     # aset statis, robots.txt & redirect URL lama
├── .github/workflows/deploy.yml# build & deploy ke GitHub Pages
├── PRODUCT.md                  # ringkasan produk & stack
├── DESIGN.md                   # token desain
└── AGENTS.md                   # konvensi kerja untuk agen/AI
```

## Pengembangan

```bash
npm install
npm run dev        # http://localhost:8080
npm run typecheck  # cek tipe TypeScript (tsconfig.app.json)
npm run lint       # ESLint
npm test           # node --test src/lib/*.test.ts
npm run build      # output ke dist/ (HTML statis per rute, 404.html, sitemap.xml)
npm run check      # typecheck + lint + test + build
npm run preview    # cek hasil build
```

## Deployment

Push ke `main` → workflow `.github/workflows/deploy.yml` (Node 24) menjalankan `npm ci`,
`npm run typecheck`, `npm run lint`, `npm test`, dan `npm run build` — plugin Vite
`static-routes` menghasilkan HTML statis (meta + canonical) untuk tiap rute dari
`src/data/seo.ts`, `dist/404.html`, dan `dist/sitemap.xml` — lalu menerbitkan `dist/`
lewat GitHub Actions Pages (`build_type: workflow`). Pull request ke `main` hanya
menjalankan tahap pemeriksaan dan build tanpa deploy.

Tidak ada branch hasil build dan tidak ada deploy key: artefak hanya hidup sebagai deployment Pages.

## URL lama (redirect)

| URL lama | Tujuan |
|---|---|
| `/HydroArena/` | `/ArenaFisikaseru/HydroArena/` |
| `/VectorArena/` | `/ArenaFisikaseru/VectorArena/` |

Redirect disimpan di `public/HydroArena/` dan `public/VectorArena/` supaya tautan yang sudah
dibagikan ke siswa tetap berfungsi meski repo arena yang lama sudah tidak ada.