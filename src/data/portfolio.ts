// ============================================================
// PORTFOLIO DATA — MUHAMAD FARREL DAVA FAUZAN
// Authoritative Source of Truth: User CV & Verified GitHub Repositories
// No fabricated publications, no fake DOIs, no dummy metrics.
// ============================================================

import type { CitationItem } from "@/lib/cite";

export const siteConfig = {
  name: "Muhamad Farrel Dava Fauzan",
  shortName: "Farrel Dava",
  title: "Muhamad Farrel Dava Fauzan | Physics Education Researcher, EdTech Developer & AI for Education",
  description:
    "Portfolio of Muhamad Farrel Dava Fauzan — Physics Education Researcher, Educational Technology Developer, and AI for Education practitioner exploring AI, NLP, learning analytics, and computational research.",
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
  role: "Physics Education Researcher · Educational Technology Developer · AI for Education",
  tagline:
    "Saya meneliti mengapa siswa salah paham tentang fisika, lalu membangun perangkat lunak yang membantu mereka mengujinya sendiri.",
  secondaryTagline:
    "Exploring how AI and computational methods can strengthen Physics Education Research and educational technology.",
  location: "Jakarta Barat, Indonesia",
  institution: "Universitas Negeri Jakarta",
  department: "Bachelor of Education — Pendidikan Fisika",
  educationPeriod: "2022 – Sekarang",
  email: "mfarreldava23@gmail.com",
  phone: "081290167472",
  whatsappUrl: "https://wa.me/6281290167472",
  avatar: "/avatar.jpg",
  bio: `Mahasiswa Pendidikan Fisika di Universitas Negeri Jakarta yang membangun fondasi riset dan educational technology berbasis bukti nyata, bukan sekadar minat. Mengembangkan sistem AI-assisted untuk riset pendidikan fisika, platform pembelajaran fisika interaktif, serta knowledge graph miskonsepsi fisika berbasis NLP.

Berpengalaman menyusun materi pelatihan riset siswa (KIR/OPSI), praktik mengajar fisika di jenjang SMA, serta memimpin divisi komunikasi ilmiah pada organisasi riset mahasiswa.

Menggabungkan fondasi Physics Education dengan computational methods, data analysis, dan pengembangan aplikasi untuk membangun solusi pendidikan yang terukur — dengan spesialisasi yang sedang berkembang pada AI for Physics Education Research.`,
  conceptualFramework: [
    {
      domain: "Physics Education",
      role: "Provides the Domain",
      description: "Grounded in conceptual change theory, misconception identification, and inquiry-based pedagogy.",
      icon: "atom",
    },
    {
      domain: "Educational Technology",
      role: "Provides the Environment",
      description: "Designing active, reflective learning spaces with responsive interactive simulations and structured scaffolds.",
      icon: "laptop",
    },
    {
      domain: "AI & Computational Methods",
      role: "Provides Analytical Tools",
      description: "Harnessing NLP, knowledge graphs, and agentic RAG for systematic literature mining and evidence synthesis.",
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
      statement: "Misconceptions are cognitive stepping stones, not deficiencies.",
      elaboration:
        "Students arrive with deeply held intuitive models. Effective physics instruction does not merely replace wrong ideas with formulas, but guides students to test, break, and rebuild their conceptual frameworks through inquiry.",
    },
    {
      id: "ph-2",
      icon: "brain",
      statement: "AI in education must preserve epistemic integrity and provenance.",
      elaboration:
        "Generative tools should augment human reasoning, not obscure evidence chains. In research and learning, AI systems must be verifiable, transparent, and grounded in domain knowledge.",
    },
    {
      id: "ph-3",
      icon: "laptop",
      statement: "Simulations must foster active inquiry, not passive observation.",
      elaboration:
        "A virtual lab is only as powerful as the thinking it demands. By allowing parameter manipulation, visual feedback, and hypothesis testing, software transforms abstract physics into tangible phenomena.",
    },
    {
      id: "ph-4",
      icon: "globe",
      statement: "Open tools and reproducible science bridge educational disparities.",
      elaboration:
        "Lightweight, accessible, open-source educational software democratizes high-quality experimental physics for schools and learners regardless of laboratory infrastructure.",
    },
  ],
};

export const coreExpertise = [
  {
    title: "Physics Education & Learning",
    description: "Pedagogy, conceptual change theory, student misconception diagnostics, and inquiry-based instructional frameworks.",
    icon: "atom",
  },
  {
    title: "Research & Scientific Writing",
    description: "Systematic literature reviews, qualitative & quantitative methodology, empirical evidence synthesis, and academic writing.",
    icon: "microscope",
  },
  {
    title: "Educational Technology Development",
    description: "Web-native learning applications, Canvas 2D/WebGL simulation design, and interactive student engagement workflows.",
    icon: "cog",
  },
  {
    title: "AI & Machine Learning (Applied)",
    description: "Applied NLP pipelines, transformer classification (IndoBERT), agentic RAG, and semantic embeddings.",
    icon: "brain",
  },
  {
    title: "Data Science & Computational Methods",
    description: "Corpus analysis, discourse metrics, exploratory data analysis, DuckDB analytics, and statistical modeling with Python.",
    icon: "chart",
  },
  {
    title: "Research Training Design",
    description: "Curriculum and multi-session slide decks for youth science programs (KIR/LDP) aligned with national OPSI standards.",
    icon: "graduation",
  },
];

export const researchInterests = [
  {
    id: "ri-1",
    category: "PHYSICS EDUCATION RESEARCH",
    title: "Conceptual Change & Misconception Mapping",
    description:
      "Investigating how students construct and reconstruct mental models of physical phenomena, identifying persistent misconception variants, and designing targeted cognitive interventions.",
    icon: "atom",
    color: "from-blue-500/10 to-blue-500/5",
    borderColor: "border-blue-500/20",
    topics: ["Conceptual Change", "Physics Misconceptions", "Learning Analytics", "Constructivism"],
  },
  {
    id: "ri-2",
    category: "AI FOR EDUCATION",
    title: "LLM-Assisted Research & Semantic Scaffolding",
    description:
      "Developing conversational and epistemic AI systems that scaffold research workflows, extract academic claims from literature, and guide student scientific inquiry without replacing human thinking.",
    icon: "brain",
    color: "from-indigo-500/10 to-indigo-500/5",
    borderColor: "border-indigo-500/20",
    topics: ["LLM-Based Research Assistance", "Semantic Analysis", "Pedagogical Scaffolding", "Epistemic UI"],
  },
  {
    id: "ri-3",
    category: "COMPUTATIONAL RESEARCH",
    title: "Literature Mining & Scientific Knowledge Graphs",
    description:
      "Applying natural language processing to large-scale scientific publications, building structured domain knowledge graphs, and automating evidence synthesis for physics education scholars.",
    icon: "orbit",
    color: "from-cyan-500/10 to-cyan-500/5",
    borderColor: "border-cyan-500/20",
    topics: ["Literature Mining", "Knowledge Graphs", "Research Automation"],
  },
];

export const technicalSkills = {
  aiMl: {
    title: "AI & Machine Learning",
    skills: ["Python", "NLP", "LLM-based Systems", "Semantic Search", "Embeddings", "IndoBERT", "Agentic RAG"],
  },
  dataComputing: {
    title: "Data & Scientific Computing",
    skills: ["Data Analysis", "Statistical Analysis", "Jupyter", "Google Colab", "NumPy", "Pandas", "DuckDB"],
  },
  webBackend: {
    title: "Web & Backend Development",
    skills: ["Next.js", "React", "FastAPI", "PostgreSQL", "SQLite", "Supabase", "TypeScript", "Tailwind CSS"],
  },
  edTech: {
    title: "Educational Technology",
    skills: ["Interactive Learning Simulation", "Canvas 2D", "WebGL", "Curriculum Design", "Assessment Design"],
  },
  research: {
    title: "Research & Academic",
    skills: ["Research Methodology", "Literature Review", "Scientific Writing", "Evidence Synthesis", "KIR/OPSI Mentorship"],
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
    level: "Conference",
    title: "Best Presenter Bidang Bahasa — CASTLE ke‑5",
    organizer: "CASTLE, Universitas Negeri Jakarta",
    year: "2025",
    icon: "award",
  },
  {
    id: "ach-7",
    level: "International",
    title: "Medali Perak IICYMS — Bidang Pendidikan",
    organizer: "IICYMS",
    year: "2024",
    icon: "medal",
  },
  {
    id: "ach-1",
    level: "National",
    title: "Juara 2 — Lomba Essay Ilmiah Nasional",
    organizer: "Politeknik Negeri Malang",
    year: "2024",
    icon: "medal",
  },
  {
    id: "ach-2",
    level: "National",
    title: "Peserta Terpilih — Program WiraWiri UNJ",
    organizer: "WMK Kemendikbudristek",
    year: "2024",
    icon: "sparkles",
  },
  {
    id: "ach-4",
    level: "Campus",
    title: "Pendanaan Program Mahasiswa Wirausaha (PMW) — FisikaSeru",
    organizer: "Universitas Negeri Jakarta",
    year: "2024",
    icon: "rocket",
  },
  {
    id: "ach-3",
    level: "National",
    title: "Juara 3 — LKTIN UNIMED Bidang Pendidikan",
    organizer: "Universitas Negeri Medan",
    year: "2023",
    icon: "award",
  },
  {
    id: "ach-5",
    level: "Campus",
    title: "Pendanaan Program Mahasiswa Wirausaha (PMW) — Pick Your Teacher",
    organizer: "Universitas Negeri Jakarta",
    year: "2023",
    icon: "lightbulb",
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
  note?: string;
  color?: string;
}

export const projects: Project[] = [
  {
    id: "conceptra",
    title: "Conceptra",
    subtitle: "NLP Knowledge Graph for Physics Misconceptions",
    domain: "Physics Education Research + NLP + Knowledge Graph + Literature Mining",
    summary:
      "Conceptra is an NLP-driven knowledge graph for physics misconceptions — a systematic literature-mining system that maps how Indonesian students misunderstand physics, built with OpenAlex API integration, NLP extraction, and graph modeling.",
    description:
      "Conceptra systematically maps physics misconceptions documented across decades of Indonesian physics education research. To ensure research-grade data integrity, the pipeline implements strict invariant checks against fabricated metadata and verifies articles against OpenAlex APIs. The platform equips researchers and educators with an interactive analytics dashboard, topic evolution trees, and misconception-to-concept graph representations.",
    problem:
      "Physics misconceptions in Indonesia have historically remained scattered across thousands of disconnected theses and journal papers without a centralized, queryable knowledge base, preventing evidence-based curriculum reform and targeted diagnostic intervention.",
    approach:
      "Engineered an automated literature collection and forensic validation pipeline utilizing OpenAlex API integration, NLP extraction, and graph modeling. Built with hard invariants preventing invalid DOIs and fabricated records.",
    techStack: ["FastAPI", "SQLite", "Next.js", "Python", "OpenAlex API", "NLP"],
    category: "RESEARCH & KNOWLEDGE GRAPH",
    tags: ["Knowledge Graph", "Physics Education", "NLP", "Literature Mining"],
    status: "Active Development",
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
    subtitle: "RAG Research Assistant for Physics Education",
    domain: "AI + Physics Education Research + Scientific Literature Intelligence",
    summary:
      "Asisten riset berbasis RAG yang menjawab pertanyaan pendidikan fisika dari 23.957 artikel OpenAlex dan menunjuk DOI sumbernya.",
    description:
      "PHYSION mengambil artikel paling relevan dari korpus pendidikan fisika 2020–2025, lalu menyusun jawaban terstruktur: state of the art, celah riset, kebaruan, dan arah berikutnya. Jawaban menunjuk DOI artikel asalnya.",
    problem:
      "Educational scholars spend excessive hours manually vetting paper methodologies, filtering low-rigor publications, and cross-referencing empirical claims across disparate repositories.",
    approach:
      "Artikel dikumpulkan lewat OpenAlex API, diubah menjadi embedding dengan Sentence Transformers, disimpan di ChromaDB, lalu disusun menjadi jawaban lewat alur RAG dalam antarmuka Streamlit.",
    techStack: ["Python", "LangChain", "ChromaDB", "Sentence Transformers", "RAG", "Streamlit"],
    category: "AI FOR EDUCATION",
    tags: ["RAG", "AI for Education", "Literature Intelligence"],
    status: "Prototype",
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
    subtitle: "Computational Science Communication & Physics Discourse Analytics",
    domain: "NLP + Deep Learning + Science Communication + Physics Education",
    summary:
      "A computational discourse-analytics platform examining how the Indonesian public engages with science education content — an NLP pipeline that classifies viewer comments into discourse acts to uncover patterns of scientific curiosity, misconceptions, and informal reasoning.",
    description:
      "This computational study explores how the Indonesian public engages with science education videos outside formal classrooms. An NLP pipeline classifies viewer comments into communicative discourse acts to surface patterns of scientific curiosity, misconceptions, and informal reasoning about physics.",
    problem:
      "Understanding public science literacy and identifying informal physics misconceptions at scale is practically impossible with manual qualitative coding when handling large volumes of conversational comments.",
    approach:
      "Built a YouTube comment harvesting and NLP discourse-classification pipeline with DuckDB for high-speed querying, an IndoBERT-based classifier across discourse categories, and a FastAPI backend with a React / Recharts analytics dashboard.",
    techStack: ["Python", "IndoBERT", "FastAPI", "DuckDB", "React 19", "Vite", "Recharts"],
    category: "COMPUTATIONAL RESEARCH",
    tags: ["NLP", "IndoBERT", "Science Communication", "Discourse Analytics"],
    status: "Completed",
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
    subtitle: "Competitive Physics Assessment Arenas",
    domain: "Assessment Design + Gamification + Physics Education",
    summary:
      "Arena evaluasi kompetitif untuk siswa SMAN 78 Jakarta: fluida, vektor dan kinematika, serta kemagnetan, dengan bonus kecepatan dan klasemen.",
    description:
      "ArenaFisikaSeru mengubah latihan soal menjadi pertandingan antarrombel. Tiap arena memegang satu materi dan satu jenjang, dari vektor di kelas X, fluida di kelas XI, sampai kemagnetan dan arus bolak-balik di kelas XII.",
    problem:
      "Evaluasi fisika di kelas sering terasa sebagai ujian yang sepi: umpan balik datang terlambat dan siswa tidak punya alasan untuk mencoba lagi.",
    approach:
      "Dibangun sebagai situs statis tanpa proses build di GitHub Pages. Hasil dikirim ke Google Sheets lewat webhook Apps Script, dan CI memeriksa sintaks, tes, serta tautan aset.",
    techStack: ["JavaScript", "HTML/CSS", "Google Apps Script", "GitHub Pages"],
    category: "EDUCATIONAL TECHNOLOGY",
    tags: ["Assessment", "Gamification", "Physics Education"],
    status: "Active Development",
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
    id: "fisikaseru",
    title: "FisikaSeru 3.0",
    subtitle: "B2C Physics Education Platform",
    domain: "Interactive Physics Learning + Constructivism + Conceptual Change",
    summary:
      "An interactive physics learning platform grounded in Constructivism and Conceptual Change Theory, featuring a 7-stage learning flow, non-skippable reflection, and real-time simulations.",
    description:
      "FisikaSeru 3.0 reimagines high school physics learning as an active sense-making journey. Built around Conceptual Change Theory, students confront cognitive discrepancies through interactive simulations, engage in structured hypothesis-testing, and complete mandatory reflection steps before formula formalization.",
    problem:
      "High school physics instruction in Indonesia frequently reduces physical phenomena to formula memorization, fostering fragile understanding and persistent misconceptions that fail during problem transfer.",
    approach:
      "Developed a web-native educational architecture featuring a 7-stage constructivist inquiry sequence, Canvas 2D / WebGL rendering with a degradation hierarchy for smooth operation across lower-spec student devices, and state persistence with Zustand & Supabase.",
    techStack: ["Next.js 16", "Supabase", "Zustand", "React Three Fiber", "Tailwind CSS"],
    category: "EDUCATIONAL TECHNOLOGY",
    tags: ["Constructivism", "Conceptual Change", "Simulation", "EdTech Platform"],
    status: "Active Development",
    featured: true,
    year: 2024,
    metrics: [
      "7-stage constructivist learning flow",
      "Non-skippable student reflection mechanism",
      "WebGL degradation hierarchy for multi-device support",
      "Recipient of PMW UNJ Entrepreneurship Funding 2024",
    ],
    githubUrl: "https://github.com/farrelfz/fisikaseru",
    color: "from-emerald-600 to-teal-700",
  },
  {
    id: "risenologi-jams",
    title: "Risenologi JAMS",
    subtitle: "Editorial Workflow Communication System",
    domain: "Research Infrastructure + Journal Management + Workflow Automation",
    summary:
      "A research infrastructure and journal workflow intelligence platform featuring human-in-control communication drafts, Sinta/Arjuna readiness tracking, reviewer registry, and audit trails.",
    description:
      "Risenologi JAMS (Journal Action Management System) streamlines academic journal editorial operations. Grounded in a 'human-in-control' principle, system-generated notification drafts for authors and reviewers require explicit editorial sign-off before dispatch, ensuring adherence to Indonesian data privacy and editorial governance.",
    problem:
      "University student-led and department journals struggle with fragmented submission tracking, unstandardized reviewer timelines, and tedious manual communication across editorial teams.",
    approach:
      "Architected an action-trigger editorial workflow featuring Sinta/Arjuna accreditation readiness evaluation, a structured reviewer registry, automated draft templating with 2-way Google Sheets synchronization, and Supabase / Next.js architecture.",
    techStack: ["Next.js", "Supabase", "FastAPI", "PostgreSQL", "Google Sheets API", "Vercel"],
    category: "RESEARCH INFRASTRUCTURE",
    tags: ["Workflow Automation", "Journal Management", "Editorial Intelligence", "Human-in-Control"],
    status: "In Development",
    featured: true,
    year: 2026,
    metrics: [
      "Human-in-control draft confirmation protocol",
      "Sinta & Arjuna accreditation readiness metrics",
      "Bi-directional Google Sheets synchronization",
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
    title: "Fasilitator Portfolio",
    description: "Facilitation portfolio showcasing student research workshops (KIR/OPSI), mentoring programs, and academic training decks.",
    githubUrl: "https://github.com/farrelfz/fasilitator",
    tags: ["Workshops", "Mentorship", "Training"],
  },
  {
    title: "Data Science Portfolio",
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
    category: "PHYSICS EDUCATION",
    excerpt:
      "Tantangan utama dalam pembelajaran fisika bukan sekadar ketiadaan alat interaktif, melainkan bagaimana pedagogi menghubungkan model konseptual siswa dengan representasi fenomena fisik secara bermakna.",
    readingTime: "6 min",
    date: "2025",
    slug: "rekonseptualisasi-pendidikan-fisika",
  },
  {
    id: "wr-2",
    title: "Prinsip Epistemik dalam Merancang AI untuk Riset Pendidikan",
    category: "AI FOR EDUCATION",
    excerpt:
      "Menjelaskan mengapa AI dalam ranah riset ilmiah harus dirancang untuk memperjelas rantai penalaran dan integritas bukti, bukan sekadar meringkas teks tanpa akuntabilitas metodologis.",
    readingTime: "8 min",
    date: "2025",
    slug: "prinsip-epistemik-ai-riset",
  },
  {
    id: "wr-3",
    title: "Membangun Observatory Miskonsepsi: Pembelajaran dari 17.000 Artikel Penelitian",
    category: "RESEARCH METHODS",
    excerpt:
      "Catatan teknis dan metodologis di balik pembangunan Conceptra — bagaimana data forensik dan invariant checks mencegah halusinasi data dalam sintesis literatur ilmiah.",
    readingTime: "10 min",
    date: "2024",
    slug: "observatory-miskonsepsi-conceptra",
  },
  {
    id: "wr-4",
    title: "Analisis Wacana Publik Sains: Apa yang Kita Pelajari dari 200.000 Komentar Edukasi?",
    category: "SCIENCE COMMUNICATION",
    excerpt:
      "Refleksi dari analisis korpus YouTube sains Indonesia menggunakan IndoBERT — memetakan pola keingintahuan, skeptisisme, dan penalaran informal masyarakat awam terhadap sains.",
    readingTime: "7 min",
    date: "2024",
    slug: "analisis-wacana-publik-sains",
  },
];

export const navigation = [
  { label: "Projects", href: "/projects" },
  { label: "Lab", href: "/laboratory" },
  { label: "Research", href: "/research" },
  { label: "Experience", href: "/experience" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/#about" },
];

export const teachingFramework = [
  {
    id: "tf-1",
    abbr: "POE",
    name: "Predict - Observe - Explain",
    description:
      "Encouraging active hypothesis formation before running physics simulations, prompting students to confront discrepancies between intuition and physical observation.",
    color: "from-blue-600 to-indigo-700",
  },
  {
    id: "tf-2",
    abbr: "CCT",
    name: "Conceptual Change Theory",
    description:
      "Diagnosing deeply rooted preconceptions through diagnostic items to create cognitive conflict and support permanent mental model restructuring.",
    color: "from-cyan-600 to-teal-700",
  },
  {
    id: "tf-3",
    abbr: "IBL",
    name: "Guided Inquiry Learning",
    description:
      "Structuring student research mentoring (KIR/OPSI) with progressive scaffolds, fostering independent variable isolation, data collection, and scientific argumentation.",
    color: "from-violet-600 to-purple-700",
  },
  {
    id: "tf-4",
    abbr: "MER",
    name: "Multiple External Representations",
    description:
      "Integrating analytical equations, dynamic phase diagrams, and real-time canvas simulations to anchor multi-perspective physics understanding.",
    color: "from-amber-600 to-orange-700",
  },
];

export const timeline = [
  {
    year: "2022",
    type: "education",
    title: "Enrolled in Pendidikan Fisika — UNJ",
    description:
      "Began undergraduate study at Universitas Negeri Jakarta, building deep foundations in physics content, pedagogy, cognitive psychology, and educational research.",
    highlight: false,
  },
  {
    year: "2024",
    type: "achievement",
    title: "Kadiv HIK KPM UNJ & Scientific Comm.",
    description:
      "Led scientific communication division at Kelompok Peneliti Muda UNJ, coordinating research media dissemination, scholarly podcasts, and departmental publications.",
    highlight: false,
  },
  {
    year: "2024",
    type: "project",
    title: "FisikaSeru 3.0",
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
    title: "Conceptra & Kok Bisa? Analytics",
    description:
      "Built a literature-mining and discourse-analytics system for physics education research — OpenAlex integration, NLP extraction, and graph modeling of physics misconceptions and science communication patterns.",
    highlight: true,
  },
  {
    year: "2026",
    type: "education",
    title: "PPKD Jakarta Pusat — Data Science",
    description:
      "Completed intensive vocational training in Python data engineering, predictive machine learning pipelines, and applied AI systems.",
    highlight: false,
  },
];

