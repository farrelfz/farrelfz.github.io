import { projects, siteConfig, writings } from "./portfolio.ts";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

const page = (path: string, title: string, description: string): RouteMeta => ({
  path,
  title: `${title} — ${siteConfig.shortName}`,
  description,
});

/** Satu sumber untuk judul, deskripsi, sitemap, dan HTML statis tiap rute. */
export const routes: RouteMeta[] = [
  { path: "/", title: siteConfig.title, description: siteConfig.description },
  page("/projects", "Proyek", "Sistem riset, analitik wacana sains, arena evaluasi, dan platform belajar fisika yang dibangun Farrel Dava."),
  ...projects.map((p) => page(`/projects/${p.id}`, p.title, p.summary)),
  page("/laboratory", "Laboratorium", "Simulator gerak proyektil dan bandul ganda yang berjalan langsung di browser."),
  page("/research", "Riset", "Miskonsepsi fisika, penambangan literatur, dan AI untuk riset pendidikan fisika."),
  page("/publications", "Publikasi dan Karya", "Artikel terbit dan karya komputasional yang dapat diverifikasi, lengkap dengan generator sitasi."),
  page("/teaching", "Mengajar", "Kerangka mengajar fisika: Predict-Observe-Explain, perubahan konseptual, dan inkuiri terbimbing."),
  page("/experience", "Pengalaman", "Pengalaman melatih riset siswa, mengajar fisika, dan memimpin komunikasi ilmiah."),
  page("/timeline", "Linimasa", "Perjalanan studi, riset, dan proyek sejak 2022."),
  page("/writing", "Tulisan", "Tulisan tentang pendidikan fisika, AI untuk riset, dan komunikasi sains."),
  ...writings.map((w) => page(`/writing/${w.slug}`, w.title, w.excerpt)),
  page("/cv", "Curriculum Vitae", "CV Muhamad Farrel Dava Fauzan, siap cetak atau disimpan sebagai PDF."),
  page("/contact", "Kontak", "Hubungi Farrel Dava untuk kolaborasi riset dan teknologi pendidikan."),
];

const notFound = page("/404", "Halaman tidak ditemukan", siteConfig.description);

export const canonical = (path: string) => siteConfig.url + (path === "/" ? "/" : `${path}/`);

export function metaFor(pathname: string): RouteMeta {
  const path = pathname.replace(/\/+$/, "") || "/";
  return routes.find((r) => r.path === path) ?? notFound;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function headTags(meta: RouteMeta): string {
  const t = esc(meta.title);
  const d = esc(meta.description);
  const known = meta.path !== "/404";
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    known ? `<link rel="canonical" href="${esc(canonical(meta.path))}" />` : `<meta name="robots" content="noindex" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${esc(canonical(known ? meta.path : "/"))}" />`,
    `<meta property="og:image" content="${esc(`${siteConfig.url}/og.jpg`)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="id_ID" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
}

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${esc(canonical(r.path))}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
