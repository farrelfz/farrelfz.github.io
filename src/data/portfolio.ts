// ============================================================
// PORTFOLIO DATA — MUHAMAD FARREL DAVA FAUZAN
// Authoritative Source of Truth: User CV & Verified GitHub Repositories
// No fabricated publications, no fake DOIs, no dummy metrics.
// ============================================================

import type { CitationItem } from "@/lib/cite";

export const siteConfig = {
  name: "Muhamad Farrel Dava Fauzan",
  shortName: "Farrel Dava",
  title: "Muhamad Farrel Dava Fauzan | Peneliti Pendidikan Fisika dan Pengembang EdTech",
  description:
      "Portofolio Muhamad Farrel Dava Fauzan: riset miskonsepsi fisika, laboratorium interaktif, analitik wacana sains, dan AI untuk pendidikan.",
  url: "https://farrelfz.github.io",
  keywords: [
    "Muhamad Farrel Dava Fauzan",
    "Physics Education Research",
    "Physics Education",
    "Educational Technology",
    "AI for Education",
    "AI in Physics Education",
    "Physics Research",
    "NLP Education",
    "Learning Analytics",
    "Educational Technology Indonesia",
    "Universitas Negeri Jakarta",
  ],
};

export const profile = {
  name: "Muhamad Farrel Dava Fauzan",
  shortName: "Farrel Dava",
  role: "Peneliti Pendidikan Fisika · Pengembang Teknologi Pendidikan · AI untuk Pendidikan",
  tagline:
    "Saya meneliti mengapa siswa salah paham tentang fisika, lalu membangun perangkat lunak yang membantu mereka mengujinya sendiri.",
  secondaryTagline:
      "Menjajaki cara AI dan metode komputasional memperkuat riset pendidikan fisika dan teknologi pendidikan.",
  location: "Jakarta Barat, Indonesia",
  institution: "Universitas Negeri Jakarta",
  department: "S1 Pendidikan Fisika",
  educationPeriod: "2022 – Sekarang",
  email: "mfarreldava23@gmail.com",
  phone: "081290167472",
  whatsappUrl: "https://wa.me/6281290167472",
  avatar: "/avatar.jpg",
  bio: `Saya mahasiswa Pendidikan Fisika di Universitas Negeri Jakarta. Saya membangun asisten riset berbasis AI, platform belajar fisika interaktif, dan knowledge graph miskonsepsi fisika dengan NLP.

Saya juga menyusun materi pelatihan riset siswa (KIR/OPSI), praktik mengajar fisika di SMA, dan pernah memimpin divisi komunikasi ilmiah di organisasi riset mahasiswa.

Benang merahnya sama: menggabungkan pendidikan fisika, analisis data, dan pengembangan aplikasi menjadi alat belajar yang hasilnya bisa diukur.`,
  conceptualFramework: [
    {
      domain: "Pendidikan Fisika",
      role: "Menentukan masalahnya",
      description:
      "Berpijak pada teori perubahan konseptual, identifikasi miskonsepsi, dan pembelajaran berbasis inkuiri.",
      icon: "atom",
    },
    {
      domain: "Teknologi Pendidikan",
      role: "Menyediakan ruang belajarnya",
      description: "Merancang ruang belajar yang aktif dan reflektif lewat simulasi interaktif dan bantuan bertahap.",
      icon: "laptop",
    },
    {
      domain: "AI dan Metode Komputasional",
      role: "Menyediakan alat analisisnya",
      description: "Memakai NLP, knowledge graph, dan agentic RAG untuk menambang literatur dan menyintesis bukti.",
      icon: "brain",
    },
  ],
  socials: {
    github: "https://github.com/farrelfz",
    instagram: "https://instagram.com/mfarreldavaf",
    twitter: "https://x.com/mfarreldavaf",
    whatsapp: "https://wa.me/6281290167472",
  },
  philosophy: [
    {
      id: "ph-1",
      icon: "atom",
      statement: "Miskonsepsi adalah pijakan berpikir, bukan kekurangan.",
      elaboration:
      "Siswa datang dengan model intuitif yang sudah mengakar. Mengajar fisika bukan mengganti gagasan keliru dengan rumus, melainkan membimbing siswa menguji, meruntuhkan, lalu membangun ulang pemahamannya lewat inkuiri.",
    },
    {
      id: "ph-2",
      icon: "brain",
      statement: "AI dalam pendidikan harus menjaga kejujuran dan asal-usul pengetahuan.",
      elaboration:
      "Alat generatif seharusnya memperkuat penalaran manusia, bukan mengaburkan rantai buktinya. Dalam riset dan belajar, sistem AI harus bisa diperiksa, transparan, dan berpijak pada ilmunya.",
    },
    {
      id: "ph-3",
      icon: "laptop",
      statement: "Simulasi harus memancing penyelidikan, bukan sekadar tontonan.",
      elaboration:
      "Lab virtual hanya sekuat pemikiran yang dituntutnya. Dengan mengubah parameter, melihat akibatnya, dan menguji hipotesis, siswa bisa merasakan fisika yang semula abstrak.",
    },
    {
      id: "ph-4",
      icon: "globe",
      statement: "Alat terbuka dan sains yang bisa diulang mempersempit kesenjangan.",
      elaboration:
      "Perangkat lunak pendidikan yang ringan dan terbuka membawa eksperimen fisika yang baik ke sekolah mana pun, dengan atau tanpa laboratorium.",
    },
  ],
};

export const coreExpertise = [
  {
    title: "Pendidikan dan Pembelajaran Fisika",
    description: "Pedagogi, teori perubahan konseptual, diagnosis miskonsepsi, dan pembelajaran berbasis inkuiri.",
    icon: "atom",
  },
  {
    title: "Riset dan Penulisan Ilmiah",
    description:
      "Tinjauan literatur sistematis, metode kualitatif dan kuantitatif, sintesis bukti, dan penulisan akademik.",
    icon: "microscope",
  },
  {
    title: "Pengembangan Teknologi Pendidikan",
    description: "Aplikasi belajar berbasis web, simulasi Canvas 2D/WebGL, dan alur belajar interaktif.",
    icon: "cog",
  },
  {
    title: "AI dan Machine Learning Terapan",
    description: "Pipeline NLP, klasifikasi transformer (IndoBERT), agentic RAG, dan embedding semantik.",
    icon: "brain",
  },
  {
    title: "Sains Data dan Metode Komputasional",
    description:
      "Analisis korpus, metrik wacana, eksplorasi data, analitik DuckDB, dan pemodelan statistik dengan Python.",
    icon: "chart",
  },
  {
    title: "Perancangan Pelatihan Riset",
    description: "Kurikulum dan slide multisesi untuk program ilmiah remaja (KIR/LDP) yang selaras standar OPSI.",
    icon: "graduation",
  },
];

export const researchInterests = [
  {
    id: "ri-1",
    category: "RISET PENDIDIKAN FISIKA",
    title: "Perubahan Konseptual dan Pemetaan Miskonsepsi",
    description:
      "Meneliti cara siswa membangun dan merombak model mental tentang gejala fisika, mengenali miskonsepsi yang bertahan, lalu merancang intervensi yang tepat sasaran.",
    icon: "atom",
    color: "from-blue-500/10 to-blue-500/5",
    borderColor: "border-blue-500/20",
    topics: [
      "Perubahan Konseptual",
      "Miskonsepsi Fisika",
      "Analitik Pembelajaran",
      "Konstruktivisme",
    ],
  },
  {
    id: "ri-2",
    category: "AI UNTUK PENDIDIKAN",
    title: "Riset Berbantuan LLM dan Scaffolding Semantik",
    description:
      "Mengembangkan sistem AI yang membantu alur riset, menggali klaim dari literatur, dan memandu penyelidikan siswa tanpa menggantikan proses berpikirnya.",
    icon: "brain",
    color: "from-indigo-500/10 to-indigo-500/5",
    borderColor: "border-indigo-500/20",
    topics: [
      "Asisten Riset LLM",
      "Analisis Semantik",
      "Scaffolding Pedagogis",
      "Antarmuka Epistemik",
    ],
  },
  {
    id: "ri-3",
    category: "RISET KOMPUTASIONAL",
    title: "Penambangan Literatur dan Knowledge Graph Ilmiah",
    description:
      "Menerapkan pemrosesan bahasa alami pada publikasi ilmiah berskala besar, menyusun knowledge graph bidang, dan mengotomatiskan sintesis bukti pendidikan fisika.",
    icon: "orbit",
    color: "from-cyan-500/10 to-cyan-500/5",
    borderColor: "border-cyan-500/20",
    topics: ["Penambangan Literatur", "Knowledge Graph", "Otomasi Riset"],
  },
];

export const technicalSkills = {
  aiMl: {
    title: "AI dan Machine Learning",
    skills: [
      "Python",
      "NLP",
      "Sistem berbasis LLM",
      "Pencarian Semantik",
      "Embedding",
      "IndoBERT",
      "Agentic RAG",
    ],
  },
  dataComputing: {
    title: "Data dan Komputasi Ilmiah",
    skills: [
      "Analisis Data",
      "Analisis Statistik",
      "Jupyter",
      "Google Colab",
      "NumPy",
      "Pandas",
      "DuckDB",
    ],
  },
  webBackend: {
    title: "Pengembangan Web dan Backend",
    skills: ["Next.js", "React", "FastAPI", "PostgreSQL", "SQLite", "Supabase", "TypeScript", "Tailwind CSS"],
  },
  edTech: {
    title: "Teknologi Pendidikan",
    skills: [
      "Simulasi Interaktif",
      "Canvas 2D",
      "WebGL",
      "Perancangan Kurikulum",
      "Perancangan Asesmen",
    ],
  },
  research: {
    title: "Riset dan Akademik",
    skills: [
      "Metodologi Riset",
      "Tinjauan Literatur",
      "Penulisan Ilmiah",
      "Sintesis Bukti",
      "Pembinaan KIR/OPSI",
    ],
  },
};

export const experiences = [
  {
    id: "exp-1",
    role: "Pelatih KIR (Karya Ilmiah Remaja)",
    period: "2025 – Sekarang",
    organization: "SMAN 95 Jakarta · SMAN 84 Jakarta · SMAI Al Azhar 20 Kembangan · SMPN 169 Jakarta",
    type: "training",
    description:
      "Melatih siswa riset di empat sekolah secara paralel untuk program Latihan Dasar Penelitian (LDP). Menyusun materi pelatihan riset, teknik perumusan masalah, teknik bertanya, dan identifikasi variabel selaras dengan standar OPSI (Olimpiade Penelitian Siswa Indonesia). Merancang slide deck multi-sesi yang disesuaikan dengan jenjang dan kebutuhan masing-masing sekolah.",
    highlights: [
      "Pelatihan paralel di 4 sekolah menengah pertama & atas di Jakarta",
      "Kurikulum selaras dengan standar Olimpiade Penelitian Siswa Indonesia (OPSI)",
      "Penyusunan modul dan slide deck multi-sesi untuk pembina, mentor, dan siswa",
    ],
    tags: ["Pelatihan Riset", "Metodologi Penelitian", "LDP", "OPSI", "KIR"],
    icon: "microscope",
  },
  {
    id: "exp-2",
    role: "Praktik Kerja Mengajar (PKM) Fisika",
    period: "2025 – Sekarang",
    organization: "SMAN 78 Jakarta",
    type: "teaching",
    description:
      "Mengajar dan menyusun perangkat pembelajaran fisika untuk materi Hukum Newton dan Dinamika Gerak pada siswa kelas XI. Mengintegrasikan pembelajaran dengan konteks STEM dunia nyata, menyusun instrumen asesmen konseptual, serta menyusun Panduan Tugas Proyek Fisika berbasis penyelidikan autentik.",
    highlights: [
      "Pengajaran materi Hukum Newton & Dinamika Gerak Kelas XI",
      "Integrasi konteks STEM dunia nyata dalam eksperimen",
      "Penyusunan instrumen asesmen fisika & Panduan Tugas Proyek",
    ],
    tags: ["Pendidikan Fisika", "Hukum Newton", "Dinamika Gerak", "STEM", "Asesmen"],
    icon: "atom",
  },
  {
    id: "exp-3",
    role: "Kepala Divisi Humas, Informasi & Komunikasi (HIK)",
    period: "2024 – 2025",
    organization: "Kelompok Peneliti Muda, Universitas Negeri Jakarta (KPM UNJ)",
    type: "organization",
    description:
      "Memimpin strategi komunikasi, publikasi ilmiah, dan diseminasi informasi kegiatan penelitian organisasi. Mengelola konten digital, dokumentasi program penelitian ilmiah mahasiswa, serta memperkuat keterlibatan dan visibilitas kegiatan riset organisasi kepada publik kampus dan sivitas akademika.",
    highlights: [
      "Perumusan strategi publikasi dan diseminasi hasil riset mahasiswa",
      "Pengelolaan kanal komunikasi dan dokumentasi program riset ilmiah",
      "Peningkatan visibilitas kegiatan penelitian di lingkungan universitas",
    ],
    tags: ["Komunikasi Ilmiah", "Diseminasi Riset", "Manajemen Publikasi", "Kepemimpinan"],
    icon: "megaphone",
  },
  {
    id: "exp-4",
    role: "Journal Manager & Steering Committee CASTLE",
    period: "2026",
    organization: "CASTLE 6 (2026), Kelompok Peneliti Muda UNJ",
    type: "organization",
    description:
      "Tercantum sebagai Journal Manager dan anggota Steering Committee CASTLE 6 tahun 2026, publikasi ilmiah yang dikelola Kelompok Peneliti Muda UNJ, sekaligus kontak utamanya bagi penulis dan pembaca.",
    highlights: [
      "Journal Manager di dewan editorial CASTLE",
      "Anggota Steering Committee CASTLE 6",
      "Kontak utama bagi penulis, pembaca, dan mitra bestari",
    ],
    tags: ["Publikasi Ilmiah", "Manajemen Jurnal", "CASTLE"],
    icon: "book",
  },
];

export const achievements = [
  {
    id: "ach-6",
    level: "Konferensi",
    title: "Best Presenter Bidang Bahasa — CASTLE ke‑5",
    organizer: "CASTLE, Universitas Negeri Jakarta",
    year: "2025",
    icon: "award",
  },
  {
    id: "ach-7",
    level: "Internasional",
    title: "Medali Perak IICYMS — Bidang Pendidikan",
    organizer: "IICYMS",
    year: "2024",
    icon: "medal",
  },
  {
    id: "ach-1",
    level: "Nasional",
    title: "Juara 2 — Lomba Essay Ilmiah Nasional",
    organizer: "Politeknik Negeri Malang",
    year: "2024",
    icon: "medal",
  },
  {
    id: "ach-2",
    level: "Nasional",
    title: "Peserta Terpilih — Program WiraWiri UNJ",
    organizer: "WMK Kemendikbudristek",
    year: "2024",
    icon: "sparkles",
  },
  {
    id: "ach-4",
    level: "Kampus",
    title: "Pendanaan Program Mahasiswa Wirausaha (PMW) — FisikaSeru",
    organizer: "Universitas Negeri Jakarta",
    year: "2024",
    icon: "rocket",
  },
  {
    id: "ach-3",
    level: "Nasional",
    title: "Juara 3 — LKTIN UNIMED Bidang Pendidikan",
    organizer: "Universitas Negeri Medan",
    year: "2023",
    icon: "award",
  },
  {
    id: "ach-5",
    level: "Kampus",
    title: "Pendanaan Program Mahasiswa Wirausaha (PMW) — Pick Your Teacher",
    organizer: "Universitas Negeri Jakarta",
    year: "2023",
    icon: "lightbulb",
  },
];

/** Sertifikasi kompetensi dan pelatihan, berkas asli di `public/certificates/`. */
export interface Certification {
  id: string;
  title: string;
  issuer: string;
  detail: string;
  date: string;
  year: string;
  validity?: string;
  pdf: string;
  preview: string;
}

export const certifications: Certification[] = [
  {
    id: "cert-bnsp-ads",
    title: "Sertifikat Kompetensi BNSP — Ilmuwan Data Muda (Associate Data Scientist)",
    issuer: "BNSP · LSP Teknologi Data Digital Indonesia",
    detail: "Bidang Kecerdasan Buatan (Artificial Intelligence)",
    date: "29 Juni 2026",
    year: "2026",
    validity: "Berlaku 3 tahun",
    pdf: "/certificates/sertifikat-bnsp-associate-data-scientist.pdf",
    preview: "/certificates/sertifikat-bnsp-associate-data-scientist.webp",
  },
  {
    id: "cert-ppkd-ds",
    title: "Pelatihan Kerja Berbasis Kompetensi — Data Scientist",
    issuer: "PPKD Jakarta Barat · Disnakertransgi DKI Jakarta",
    detail: "Angkatan 2 Tahun 2026, 160 jam pelatihan (25 Mei–26 Juni 2026)",
    date: "26 Juni 2026",
    year: "2026",
    pdf: "/certificates/sertifikat-ppkd-jakarta-barat-data-scientist.pdf",
    preview: "/certificates/sertifikat-ppkd-jakarta-barat-data-scientist.webp",
  },
  {
    id: "cert-ppkd-best",
    title: "Peserta Terbaik — Pelatihan & Uji Kompetensi Data Science / Scientist",
    issuer: "PPKD Jakarta Barat · Disnakertransgi DKI Jakarta",
    detail: "Dinyatakan sebagai peserta terbaik pelatihan 25 Mei–26 Juni 2026",
    date: "26 Juni 2026",
    year: "2026",
    pdf: "/certificates/sertifikat-ppkd-jakarta-barat-peserta-terbaik.pdf",
    preview: "/certificates/sertifikat-ppkd-jakarta-barat-peserta-terbaik.webp",
  },
];

/** Artikel terbit. */
export const publications: (CitationItem & { url: string; article: NonNullable<CitationItem["article"]> })[] = [
  {
    id: "pub-varistor",
    title:
      "Simulation-Assisted Instruction on Electro-Thermal Relationships in Metal-Oxide Varistors Using the FDTD Method",
    authors: ["Muhamad Farrel Dava Fauzan", "Nur Siffa", "Fita Pratiwi", "Okan Fadilah", "Defi Rosiana Azizah"],
    year: 2025,
    type: "Artikel jurnal",
    url: "https://mjipublisher.com/index.php/cser/article/view/141",
    doi: "10.58797/cser.030203",
    article: { container: "Current STEAM and Education Research", volume: "3", issue: "2", pages: "73-88" },
  },
  {
    id: "pub-semiotika",
    title:
      "Analisis Semiotika Visual pada Poster Hari Olahraga Nasional 2023 di Akun Instagram Presiden Jokowi",
    authors: ["Muhamad Farrel Dava Fauzan", "Tsabita Muthia Zahra", "Azkia Tamami"],
    year: 2024,
    type: "Prosiding konferensi",
    url: "https://conference-proceedings.kpmunj.org/index.php/castleproceedings/article/view/54",
    article: { container: "CASTLE Proceedings", volume: "4", pages: "713-720", proceedings: true },
  },
];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  summary: string;
  description: string;
  problem: string;
  approach: string;
  techStack: string[];
  category: string;
  tags: string[];
  status: string;
  featured: boolean;
  year: number;
  metrics: string[];
  figure?: { value: string; label: string };
  githubUrl?: string;
  demoUrl?: string;
  preview?: string;
  /** Bagian produk yang punya alamat sendiri. */
  parts?: { title: string; description: string; url: string }[];
  note?: string;
  color?: string;
}

export const projects: Project[] = [
  {
    id: "fisikaseru",
    title: "FisikaSeru",
    subtitle: "Laboratorium dan Platform Belajar Fisika SMA",
    domain: "Laboratorium Virtual + Diagnosis Miskonsepsi + Perubahan Konseptual",
    summary:
      "Platform fisika SMA yang sudah tayang di fisikaseru.com. Siswa menebak, mengukur di lab virtual, lalu membandingkan data dengan dugaannya. Guru bisa menyusun modul ajar, LKPD, soal, dan rubrik.",
    description:
      "FisikaSeru menyatukan empat ruang dalam satu alur belajar: Materi, Laboratorium, Arena, dan Teach. Lab Kalor Adaptif membuka percobaan dengan tes diagnostik empat tingkat, lalu memilih eksperimen dari miskonsepsi yang paling kuat muncul. Setelah mengambil data yang sengaja dibuat berderau, siswa menulis refleksi dan berdiskusi dengan Si Dul, program AI yang mengajukan pertanyaan, bukan memberi jawaban.",
    problem:
      "Pembelajaran fisika SMA di Indonesia sering menyusut menjadi hafalan rumus. Pemahaman siswa jadi rapuh, dan miskonsepsinya muncul lagi saat soalnya berubah.",
    approach:
      "Satu aplikasi Next.js melayani lima subdomain. Setiap simulasi menampilkan persamaan, variabel SI, asumsi, dan batas validitasnya. Skor Arena dihitung ulang di server, siswa di kelas Kalor hanya tercatat dengan kode, dan data pribadi yang dikenali disamarkan sebelum pesan dikirim ke penyedia AI.",
    techStack: ["Next.js 16", "React 19", "TypeScript", "React Three Fiber", "MySQL", "Drizzle ORM", "Better Auth", "Tailwind CSS"],
    category: "TEKNOLOGI PENDIDIKAN",
    tags: ["Laboratorium Virtual", "Perubahan Konseptual", "Miskonsepsi", "Platform EdTech"],
    status: "Sudah tayang",
    featured: true,
    year: 2026,
    metrics: [
      "4 lab virtual: Kalor, Bandul, Gerak Parabola, Millikan",
      "29 topik, 33 materi, dan 224 soal latihan",
      "Tes diagnostik empat tingkat, 11 butir",
      "4 jenis instrumen guru siap cetak",
    ],
    figure: { value: "29", label: "topik fisika, 4 lab virtual, 224 soal latihan" },
    demoUrl: "https://fisikaseru.com",
    preview: "/previews/fisikaseru.webp",
    parts: [
      {
        title: "Laboratorium",
        description: "Eksperimen terbimbing tujuh tahap atau eksplorasi bebas, dengan data yang bisa diunduh sebagai CSV.",
        url: "https://labs.fisikaseru.com",
      },
      {
        title: "Materi",
        description: "29 topik Fase E–F dalam bentuk slide 16:9, halaman A4, dan lembar latihan, plus glosarium 77 istilah.",
        url: "https://learning.fisikaseru.com",
      },
      {
        title: "Arena",
        description: "Tantangan harian dengan papan peringkat, latihan per materi, dan ujian memakai kode dari guru.",
        url: "https://arena.fisikaseru.com",
      },
      {
        title: "Teach",
        description: "Studio guru untuk modul ajar, LKPD, paket soal, dan rubrik, lengkap dengan kelas dan ujian.",
        url: "https://teach.fisikaseru.com",
      },
    ],
    note: "Sebagian besar materi masih ditinjau ahli dan ditandai di situsnya. Kode sumbernya belum dibuka untuk umum.",
    color: "from-emerald-600 to-teal-700",
  },
  {
    id: "conceptra",
    title: "Conceptra",
    subtitle: "Knowledge Graph Miskonsepsi Fisika Berbasis NLP",
    domain: "Riset Pendidikan Fisika + NLP + Knowledge Graph + Penambangan Literatur",
    summary:
      "Knowledge graph yang memetakan cara siswa Indonesia salah memahami fisika, disusun dari 17.755 artikel riset dengan OpenAlex, NLP, dan pemodelan graf.",
    description:
      "Conceptra memetakan miskonsepsi fisika yang tercatat dalam puluhan tahun riset pendidikan fisika Indonesia. Agar datanya layak dipakai riset, pipeline menolak metadata yang tidak sah dan mencocokkan artikel dengan OpenAlex. Peneliti dan guru mendapat dasbor analitik, pohon perkembangan topik, dan graf yang menghubungkan miskonsepsi dengan konsepnya.",
    problem:
      "Temuan miskonsepsi fisika di Indonesia tersebar di ribuan skripsi dan artikel jurnal tanpa basis pengetahuan terpusat. Akibatnya, perbaikan kurikulum dan tes diagnostik sulit berpijak pada bukti.",
    approach:
      "Pipeline mengumpulkan literatur lewat OpenAlex API, memeriksa keabsahannya, mengekstrak isi dengan NLP, lalu memodelkannya sebagai graf. Aturan ketat menahan DOI yang tidak valid dan data rekaan.",
    techStack: ["FastAPI", "SQLite", "Next.js", "Python", "OpenAlex API", "NLP"],
    category: "RISET & KNOWLEDGE GRAPH",
    tags: ["Knowledge Graph", "Pendidikan Fisika", "NLP", "Penambangan Literatur"],
    status: "Dikembangkan aktif",
    featured: true,
    year: 2026,
    metrics: [
      "17.755 artikel terverifikasi, 1996–2026",
      "1.002 varian miskonsepsi",
      "8 modul analitik",
    ],
    figure: { value: "17.755", label: "artikel riset dipetakan" },
    githubUrl: "https://github.com/farrelfz/conceptra",
    color: "from-blue-600 to-cyan-700",
  },
  {
    id: "physion",
    title: "PHYSION / PERC Engine",
    subtitle: "Asisten Riset RAG untuk Pendidikan Fisika",
    domain: "AI + Riset Pendidikan Fisika + Literatur Ilmiah",
    summary:
      "Asisten riset berbasis RAG yang menjawab pertanyaan pendidikan fisika dari 23.957 artikel OpenAlex dan menunjuk DOI sumbernya.",
    description:
      "PHYSION mengambil artikel paling relevan dari korpus pendidikan fisika 2020–2025, lalu menyusun jawaban terstruktur: state of the art, celah riset, kebaruan, dan arah berikutnya. Jawaban menunjuk DOI artikel asalnya.",
    problem:
      "Peneliti pendidikan menghabiskan banyak waktu untuk memeriksa metode artikel satu per satu, menyaring publikasi yang lemah, dan mencocokkan klaim di berbagai repositori.",
    approach:
      "Artikel dikumpulkan lewat OpenAlex API, diubah menjadi embedding dengan Sentence Transformers, disimpan di ChromaDB, lalu disusun menjadi jawaban lewat alur RAG dalam antarmuka Streamlit.",
    techStack: ["Python", "LangChain", "ChromaDB", "Sentence Transformers", "RAG", "Streamlit"],
    category: "AI UNTUK PENDIDIKAN",
    tags: ["RAG", "AI untuk Pendidikan", "Literatur Ilmiah"],
    status: "Purwarupa",
    note: "Kode pipeline dan antarmukanya terbuka di GitHub. Belum ada demo publik.",
    featured: true,
    year: 2026,
    metrics: [
      "23.957 artikel OpenAlex, 2020–2025",
      "Pencarian semantik dengan ChromaDB",
      "Jawaban menunjuk DOI sumber",
    ],
    githubUrl: "https://github.com/farrelfz/Physion",
    color: "from-indigo-600 to-violet-700",
  },
  {
    id: "kok-bisa-analytics",
    title: "Kok Bisa? Physics Discourse Analytics",
    subtitle: "Analitik Wacana Publik tentang Fisika di YouTube",
    domain: "NLP + Deep Learning + Komunikasi Sains + Pendidikan Fisika",
    summary:
      "Platform analitik yang membaca cara publik Indonesia menanggapi konten sains. Pipeline NLP mengelompokkan komentar penonton untuk menemukan pola rasa ingin tahu, miskonsepsi, dan penalaran sehari-hari.",
    description:
      "Studi komputasional ini menelusuri cara publik Indonesia berinteraksi dengan video sains di luar kelas. Pipeline NLP mengelompokkan komentar ke dalam tindak wacana, sehingga pola rasa ingin tahu, miskonsepsi, dan penalaran informal tentang fisika bisa terlihat.",
    problem:
      "Literasi sains publik dan miskonsepsi fisika hampir mustahil dipetakan dengan pengodean manual ketika jumlah komentarnya ratusan ribu.",
    approach:
      "Pipeline mengumpulkan komentar YouTube, menyimpannya di DuckDB agar cepat ditelusuri, lalu mengklasifikasikannya dengan IndoBERT. Hasilnya disajikan lewat backend FastAPI dan dasbor React dengan Recharts.",
    techStack: ["Python", "IndoBERT", "FastAPI", "DuckDB", "React 19", "Vite", "Recharts"],
    category: "RISET KOMPUTASIONAL",
    tags: ["NLP", "IndoBERT", "Komunikasi Sains", "Analitik Wacana"],
    status: "Selesai",
    featured: true,
    year: 2026,
    metrics: [
      "202.429 komentar dari 35 video",
      "Macro F1 97,40% dan akurasi 97,73% pada data uji",
      "8 kategori tindak wacana",
    ],
    figure: { value: "202.429", label: "komentar diklasifikasi" },
    githubUrl: "https://github.com/farrelfz/kok-bisa-physics-discourse-analytics",
    demoUrl: "https://farrelfz.github.io/kok-bisa-physics-discourse-analytics/",
    preview: "/previews/kok-bisa-analytics.webp",
    color: "from-amber-600 to-rose-700",
  },
  {
    id: "arena-fisikaseru",
    title: "ArenaFisikaSeru",
    subtitle: "Arena Evaluasi Fisika yang Kompetitif",
    domain: "Perancangan Asesmen + Gamifikasi + Pendidikan Fisika",
    summary:
      "Arena evaluasi kompetitif untuk siswa SMAN 78 Jakarta: fluida, vektor dan kinematika, serta kemagnetan, dengan bonus kecepatan dan klasemen.",
    description:
      "ArenaFisikaSeru mengubah latihan soal menjadi pertandingan antarrombel. Tiap arena memegang satu materi dan satu jenjang, dari vektor di kelas X, fluida di kelas XI, sampai kemagnetan dan arus bolak-balik di kelas XII.",
    problem:
      "Evaluasi fisika di kelas sering terasa sebagai ujian yang sepi: umpan balik datang terlambat dan siswa tidak punya alasan untuk mencoba lagi.",
    approach:
      "Dibangun sebagai situs statis tanpa proses build di GitHub Pages. Hasil dikirim ke Google Sheets lewat webhook Apps Script, dan CI memeriksa sintaks, tes, serta tautan aset.",
    techStack: ["JavaScript", "HTML/CSS", "Google Apps Script", "GitHub Pages"],
    category: "TEKNOLOGI PENDIDIKAN",
    tags: ["Asesmen", "Gamifikasi", "Pendidikan Fisika"],
    status: "Dikembangkan aktif",
    featured: true,
    year: 2026,
    metrics: [
      "Materi kelas X, XI, dan XII",
      "HydroArena: 25 soal terkurasi",
      "VectorArena: 8 zona dan 5 mode permainan",
    ],
    figure: { value: "3", label: "jenjang, kelas X sampai XII" },
    githubUrl: "https://github.com/farrelfz/ArenaFisikaseru",
    demoUrl: "https://farrelfz.github.io/ArenaFisikaseru/",
    preview: "/previews/arena-fisikaseru.webp",
  },
  {
    id: "risenologi-jams",
    title: "Risenologi JAMS",
    subtitle: "Sistem Alur Kerja dan Komunikasi Redaksi Jurnal",
    domain: "Infrastruktur Riset + Pengelolaan Jurnal + Otomasi Alur Kerja",
    summary:
      "Platform pengelolaan jurnal dengan draf komunikasi yang disetujui manusia, pemantauan kesiapan Sinta/Arjuna, data mitra bestari, dan jejak audit.",
    description:
      "Risenologi JAMS (Journal Accreditation & Management System) merapikan kerja redaksi jurnal ilmiah. Sistem menyiapkan draf pemberitahuan untuk penulis dan mitra bestari, tetapi redaksi harus menyetujuinya sebelum dikirim. Kendali tetap di tangan manusia.",
    problem:
      "Jurnal mahasiswa dan program studi sering kesulitan melacak naskah, menjaga tenggat mitra bestari, dan berkomunikasi antarredaksi secara manual.",
    approach:
      "Alur kerja redaksi dipicu oleh tindakan, dilengkapi evaluasi kesiapan akreditasi Sinta/Arjuna, data mitra bestari, dan templat draf yang tersinkron dua arah dengan Google Sheets. Dibangun dengan Next.js dan Supabase.",
    techStack: ["Next.js", "Supabase", "FastAPI", "PostgreSQL", "Google Sheets API", "Vercel"],
    category: "INFRASTRUKTUR RISET",
    tags: ["Otomasi Alur Kerja", "Pengelolaan Jurnal", "Redaksi", "Human-in-Control"],
    status: "Dalam pengembangan",
    featured: true,
    year: 2026,
    metrics: [
      "Draf komunikasi wajib disetujui redaksi",
      "Metrik kesiapan akreditasi Sinta dan Arjuna",
      "Sinkronisasi dua arah dengan Google Sheets",
    ],
    githubUrl: "https://github.com/farrelfz/Risenologi-JAMS",
    demoUrl: "https://risenologi-jams.vercel.app",
    note: "Aplikasi internal: demo hanya menampilkan halaman masuk untuk tim editorial Risenologi.",
    color: "from-sky-600 to-blue-800",
  },
];

export interface SecondaryProject {
  title: string;
  description: string;
  githubUrl?: string;
  siteUrl?: string;
  tags: string[];
}

export const secondaryProjects: SecondaryProject[] = [
  {
    title: "EduText",
    description: "Generator dokumen ajar Indonesia (Modul Ajar, RPP) dengan antrean kerja dan ekspor PDF.",
    githubUrl: "https://github.com/farrelfz/edutext",
    tags: ["Next.js", "Prisma", "BullMQ"],
  },
  {
    title: "Katalog Fasilitator SKBM",
    description: "Katalog fasilitator Sekolah KIR Binaan KPM: profil, keahlian, program, dan kontak lewat WhatsApp.",
    githubUrl: "https://github.com/farrelfz/fasilitator",
    tags: ["Next.js", "Katalog", "KIR"],
  },
  {
    title: "Portofolio Data Science",
    description: "Prediksi attrition karyawan dengan ANN, estimasi premi asuransi, dan prediksi langganan e-commerce dalam aplikasi Streamlit.",
    githubUrl: "https://github.com/farrelfz/data-science-farrelfz",
    siteUrl: "https://farrelfz.github.io/data-science-farrelfz/",
    tags: ["Python", "TensorFlow", "Streamlit"],
  },
  {
    title: "KPM UNJ Events",
    description: "Portal terpadu tiga acara akademik KPM UNJ: konferensi CASTLE, seminar SKILL, dan pameran EXPO.",
    githubUrl: "https://github.com/farrelfz/kpm-unj-events",
    tags: ["Next.js", "TypeScript", "Three.js"],
  },
];

export interface Writing {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  readingTime: string;
  date: string;
  slug: string;
}

export const writings: Writing[] = [
  {
    id: "wr-1",
    title: "Mengapa Pendidikan Fisika Membutuhkan Rekonseptualisasi, Bukan Sekadar Alat Baru",
    category: "PENDIDIKAN FISIKA",
    excerpt:
      "Tantangan utama dalam pembelajaran fisika bukan sekadar ketiadaan alat interaktif, melainkan bagaimana pedagogi menghubungkan model konseptual siswa dengan representasi fenomena fisik secara bermakna.",
    readingTime: "6 menit",
    date: "2025",
    slug: "rekonseptualisasi-pendidikan-fisika",
  },
  {
    id: "wr-2",
    title: "Prinsip Epistemik dalam Merancang AI untuk Riset Pendidikan",
    category: "AI UNTUK PENDIDIKAN",
    excerpt:
      "Menjelaskan mengapa AI dalam ranah riset ilmiah harus dirancang untuk memperjelas rantai penalaran dan integritas bukti, bukan sekadar meringkas teks tanpa akuntabilitas metodologis.",
    readingTime: "8 menit",
    date: "2025",
    slug: "prinsip-epistemik-ai-riset",
  },
  {
    id: "wr-3",
    title: "Membangun Observatory Miskonsepsi: Pembelajaran dari 17.000 Artikel Penelitian",
    category: "METODE RISET",
    excerpt:
      "Catatan teknis dan metodologis di balik pembangunan Conceptra — bagaimana data forensik dan invariant checks mencegah halusinasi data dalam sintesis literatur ilmiah.",
    readingTime: "10 menit",
    date: "2024",
    slug: "observatory-miskonsepsi-conceptra",
  },
  {
    id: "wr-4",
    title: "Analisis Wacana Publik Sains: Apa yang Kita Pelajari dari 200.000 Komentar Edukasi?",
    category: "KOMUNIKASI SAINS",
    excerpt:
      "Refleksi dari analisis korpus YouTube sains Indonesia menggunakan IndoBERT — memetakan pola keingintahuan, skeptisisme, dan penalaran informal masyarakat awam terhadap sains.",
    readingTime: "7 menit",
    date: "2024",
    slug: "analisis-wacana-publik-sains",
  },
];

export const navigation = [
  { label: "Proyek", href: "/projects" },
  { label: "Lab", href: "/laboratory" },
  { label: "Riset", href: "/research" },
  { label: "Pengalaman", href: "/experience" },
  { label: "Tulisan", href: "/writing" },
  { label: "Tentang", href: "/#about" },
];

export const teachingFramework = [
  {
    id: "tf-1",
    abbr: "POE",
    name: "Predict-Observe-Explain",
    description:
      "Siswa menebak dulu sebelum simulasi dijalankan, lalu berhadapan dengan selisih antara intuisi dan hasil pengamatannya.",
    color: "from-blue-600 to-indigo-700",
  },
  {
    id: "tf-2",
    abbr: "CCT",
    name: "Teori Perubahan Konseptual",
    description:
      "Prakonsepsi yang mengakar didiagnosis lewat soal khusus, lalu diguncang dengan konflik kognitif agar model mentalnya tersusun ulang.",
    color: "from-cyan-600 to-teal-700",
  },
  {
    id: "tf-3",
    abbr: "IBL",
    name: "Inkuiri Terbimbing",
    description:
      "Pembinaan riset siswa (KIR/OPSI) berjalan bertahap: memisahkan variabel, mengumpulkan data, sampai menyusun argumen ilmiah.",
    color: "from-violet-600 to-purple-700",
  },
  {
    id: "tf-4",
    abbr: "MER",
    name: "Representasi Majemuk",
    description:
      "Persamaan, diagram, dan simulasi waktu nyata dipakai bersama agar satu gejala fisika dipahami dari beberapa sudut.",
    color: "from-amber-600 to-orange-700",
  },
];

export const timeline = [
  {
    year: "2022",
    type: "education",
    title: "Mulai Kuliah Pendidikan Fisika di UNJ",
    description:
      "Memulai studi sarjana di Universitas Negeri Jakarta dan mendalami fisika, pedagogi, psikologi kognitif, serta riset pendidikan.",
    highlight: false,
  },
  {
    year: "2024",
    type: "achievement",
    title: "Kepala Divisi HIK, KPM UNJ",
    description:
      "Memimpin divisi komunikasi ilmiah Kelompok Peneliti Muda UNJ: diseminasi riset, siniar ilmiah, dan publikasi organisasi.",
    highlight: false,
  },
  {
    year: "2024",
    type: "project",
    title: "FisikaSeru",
    description:
      "Merancang laboratorium fisika virtual dengan integrasi numerik dan rendering interaktif di browser.",
    highlight: false,
  },
  {
    year: "2025",
    type: "achievement",
    title: "Pelatih KIR di Empat Sekolah",
    description:
      "Melatih siswa riset di SMAN 95, SMAN 84, SMAI Al Azhar 20 Kembangan, dan SMPN 169 Jakarta dengan materi yang selaras standar Olimpiade Penelitian Siswa Indonesia (OPSI).",
    highlight: true,
  },
  {
    year: "2026",
    type: "research",
    title: "Conceptra dan Kok Bisa? Analytics",
    description:
      "Membangun sistem penambangan literatur dan analitik wacana untuk riset pendidikan fisika dengan OpenAlex, NLP, dan pemodelan graf.",
    highlight: true,
  },
  {
    year: "2026",
    type: "project",
    title: "FisikaSeru Tayang di fisikaseru.com",
    description:
      "Membuka empat ruang belajar untuk umum: Materi, Laboratorium, Arena, dan Teach, dengan 4 lab virtual dan 29 topik fisika SMA.",
    highlight: true,
  },
  {
    year: "2026",
    type: "education",
    title: "PPKD Jakarta Barat — Data Scientist",
    description:
      "Menuntaskan pelatihan vokasi berbasis kompetensi 160 jam pelatihan (25 Mei–26 Juni 2026): rekayasa data dengan Python, machine learning prediktif, dan sistem AI terapan.",
    highlight: false,
  },
];

