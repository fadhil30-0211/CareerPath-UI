export interface RoadmapStep {
  phase: string;
  title: string;
  duration: string;
  topics: string[];
}

export interface Profession {
  id: string;
  slug: string;
  title: string;
  category: "Engineering" | "Data & AI" | "Product & Design" | "Security & Infra";
  summary: string;
  demandLevel: "Tinggi" | "Sangat Tinggi" | "Stabil";
  salaryRange: string;
  coreSkills: string[];
  interestTags: string[];
  roadmap: RoadmapStep[];
}

export const PROFESSIONS: Profession[] = [
  {
    id: "prof-1",
    slug: "full-stack-web-developer",
    title: "Full Stack Web Developer",
    category: "Engineering",
    summary:
      "Membangun aplikasi web secara menyeluruh dari antarmuka pengguna yang responsif hingga logika server, API, dan pengelolaan basis data.",
    demandLevel: "Sangat Tinggi",
    salaryRange: "Rp 8 jt – Rp 22 jt / bulan",
    coreSkills: ["TypeScript", "React", "Laravel / Node.js", "REST API", "SQL"],
    interestTags: ["membangun aplikasi", "logika sistem", "antarmuka web"],
    roadmap: [
      {
        phase: "Tahap 1 • Fondasi Web",
        title: "HTML Semantik, CSS Modern & JavaScript",
        duration: "4 Minggu",
        topics: ["Layout Flexbox & Grid", "DOM Manipulation", "Fetch API & Async"],
      },
      {
        phase: "Tahap 2 • Frontend & Backend",
        title: "React + TypeScript & Arsitektur MVC",
        duration: "6 Minggu",
        topics: ["State Management", "Autentikasi JWT/Session", "Relasi Database SQL"],
      },
      {
        phase: "Tahap 3 • Produksi",
        title: "Pengujian, Keamanan & Deployment",
        duration: "4 Minggu",
        topics: ["Validasi Input & OWASP", "CI/CD Dasar", "Optimasi Performa"],
      },
    ],
  },
  {
    id: "prof-2",
    slug: "ui-ux-product-designer",
    title: "UI/UX Product Designer",
    category: "Product & Design",
    summary:
      "Merancang pengalaman digital yang mudah dipahami pengguna melalui riset kebutuhan, arsitektur informasi, wireframe, hingga sistem desain interaktif.",
    demandLevel: "Tinggi",
    salaryRange: "Rp 7 jt – Rp 18 jt / bulan",
    coreSkills: ["Figma", "Design System", "User Research", "Wireframing", "Usability Testing"],
    interestTags: ["visual & estetika", "empati pengguna", "prototyping"],
    roadmap: [
      {
        phase: "Tahap 1 • Prinsip Desain",
        title: "Hierarki Visual, Tipografi & Warna",
        duration: "3 Minggu",
        topics: ["Grid System 8pt", "Kontras Aksesibilitas", "Komponen Auto-Layout Figma"],
      },
      {
        phase: "Tahap 2 • Riset & Alur",
        title: "User Flow, Wireframe & Prototyping",
        duration: "5 Minggu",
        topics: ["Wawancara Pengguna", "Information Architecture", "Interactive Prototype"],
      },
      {
        phase: "Tahap 3 • Validasi",
        title: "Usability Testing & Handoff Developer",
        duration: "3 Minggu",
        topics: ["Pengujian Skala Likert", "Design Tokens", "Dokumentasi Spesifikasi"],
      },
    ],
  },
  {
    id: "prof-3",
    slug: "data-analyst",
    title: "Data Analyst",
    category: "Data & AI",
    summary:
      "Mengolah data mentah menjadi wawasan bisnis yang terukur menggunakan kueri statistik, pembersihan data, dan dasbor visual.",
    demandLevel: "Sangat Tinggi",
    salaryRange: "Rp 7,5 jt – Rp 19 jt / bulan",
    coreSkills: ["SQL", "Python (Pandas)", "Excel / Spreadsheet", "Visualisasi Data", "Statistika"],
    interestTags: ["analisis angka", "pola & tren", "pengambilan keputusan"],
    roadmap: [
      {
        phase: "Tahap 1 • Pengolahan Dasar",
        title: "Spreadsheet Lanjut & Kueri SQL",
        duration: "4 Minggu",
        topics: ["Agregasi & Join Tabel", "Pivot & Pembersihan Data", "Metrik Bisnis"],
      },
      {
        phase: "Tahap 2 • Pemrograman Data",
        title: "Analisis Data dengan Python",
        duration: "5 Minggu",
        topics: ["Pandas & NumPy", "Exploratory Data Analysis", "Uji Hipotesis Dasar"],
      },
      {
        phase: "Tahap 3 • Komunikasi Visual",
        title: "Storytelling & Dasbor Interaktif",
        duration: "3 Minggu",
        topics: ["Pemilihan Grafik Tepat", "Laporan Eksekutif", "Studi Kasus Portofolio"],
      },
    ],
  },
  {
    id: "prof-4",
    slug: "mobile-app-developer",
    title: "Mobile App Developer",
    category: "Engineering",
    summary:
      "Mengembangkan aplikasi ponsel Android maupun lintas platform yang ringan, stabil, dan terintegrasi dengan layanan perangkat keras maupun cloud.",
    demandLevel: "Tinggi",
    salaryRange: "Rp 8 jt – Rp 21 jt / bulan",
    coreSkills: ["Kotlin / Flutter", "State Management", "Local Storage", "REST API", "UI Responsif"],
    interestTags: ["aplikasi mobile", "membangun aplikasi", "interaksi sentuh"],
    roadmap: [
      {
        phase: "Tahap 1 • Bahasa & UI Mobile",
        title: "Pemrograman Kotlin / Dart & Layout",
        duration: "4 Minggu",
        topics: ["OOP & Asynchronous", "Navigasi Layar", "Adaptasi Ukuran Layar"],
      },
      {
        phase: "Tahap 2 • Data & Jaringan",
        title: "Konsumsi API & Penyimpanan Lokal",
        duration: "5 Minggu",
        topics: ["Retrofit / HTTP Client", "SQLite / Room", "Penanganan Offline"],
      },
      {
        phase: "Tahap 3 • Rilis",
        title: "Debugging, Performa & Publikasi",
        duration: "3 Minggu",
        topics: ["Manajemen Memori", "Push Notification", "Build & Signing APK/AAB"],
      },
    ],
  },
  {
    id: "prof-5",
    slug: "cyber-security-analyst",
    title: "Cyber Security Analyst",
    category: "Security & Infra",
    summary:
      "Melindungi infrastruktur jaringan, aplikasi, dan data organisasi dari celah keamanan melalui pemantauan, audit, serta simulasi serangan.",
    demandLevel: "Sangat Tinggi",
    salaryRange: "Rp 9 jt – Rp 25 jt / bulan",
    coreSkills: ["Jaringan Komputer", "Linux", "Web Security", "Analisis Log", "Kriptografi Dasar"],
    interestTags: ["keamanan sistem", "investigasi", "logika sistem"],
    roadmap: [
      {
        phase: "Tahap 1 • Fondasi Sistem",
        title: "Jaringan TCP/IP & Administrasi Linux",
        duration: "4 Minggu",
        topics: ["Protokol HTTP/DNS", "Command Line & Bash", "Manajemen Hak Akses"],
      },
      {
        phase: "Tahap 2 • Keamanan Aplikasi",
        title: "Kerentanan Web & Kriptografi",
        duration: "5 Minggu",
        topics: ["OWASP Top 10", "Hashing & Enkripsi", "Pengujian Penetrasi Dasar"],
      },
      {
        phase: "Tahap 3 • Pertahanan",
        title: "Monitoring Insiden & Mitigasi",
        duration: "4 Minggu",
        topics: ["Analisis Traffic Jaringan", "Hardening Server", "Pelaporan Audit"],
      },
    ],
  },
  {
    id: "prof-6",
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    category: "Data & AI",
    summary:
      "Melatih dan mengintegrasikan model kecerdasan buatan ke dalam produk perangkat lunak untuk prediksi, klasifikasi, maupun pemrosesan bahasa.",
    demandLevel: "Tinggi",
    salaryRange: "Rp 10 jt – Rp 28 jt / bulan",
    coreSkills: ["Python", "Scikit-Learn / PyTorch", "Evaluasi Model", "Data Pipeline", "API Deployment"],
    interestTags: ["kecerdasan buatan", "analisis angka", "riset algoritma"],
    roadmap: [
      {
        phase: "Tahap 1 • Matematika & Python",
        title: "Aljabar Linear, Probabilitas & Python",
        duration: "4 Minggu",
        topics: ["Vektor & Matriks", "Distribusi Statistik", "Manipulasi Dataset"],
      },
      {
        phase: "Tahap 2 • Pemodelan",
        title: "Supervised & Unsupervised Learning",
        duration: "6 Minggu",
        topics: ["Regresi & Klasifikasi", "Feature Engineering", "Validasi Silang & Metrik"],
      },
      {
        phase: "Tahap 3 • Integrasi",
        title: "Menyajikan Model sebagai Layanan",
        duration: "4 Minggu",
        topics: ["FastAPI / Flask", "Optimasi Inferensi", "Monitoring Akurasi"],
      },
    ],
  },
];