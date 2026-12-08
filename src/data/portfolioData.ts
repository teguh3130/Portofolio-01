import type {
  CertificateItem,
  EducationItem,
  MusicTrack,
  NavSectionId,
  Project,
  ProjectCategory,
  SkillGroup,
  SocialLink,
  StatItem,
} from '../types/portfolio';

export const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  greeting: 'Welcome to My Portfolio',
  headline: 'Building Digital Experiences',
  name: 'Teguh Dwi Santoso',
  role: 'Software Developer',
  schoolBadge: 'SMK • Rekayasa Perangkat Lunak (RPL)',
  heroDescription:
    'Pelajar SMK jurusan Rekayasa Perangkat Lunak yang antusias membangun aplikasi web, mobile, sistem IoT, dan mengeksplorasi teknologi baru melalui proyek nyata.',
  avatar: '/images/teguh-profile.jpg',
  aboutParagraphs: [
    'Halo, saya Teguh Dwi Santoso, seorang pelajar SMK jurusan Rekayasa Perangkat Lunak (RPL) yang memiliki ketertarikan mendalam pada software engineering, web development, mobile development, Internet of Things (IoT), dan game development.',
    'Saya percaya cara terbaik memahami teknologi adalah melalui eksperimen langsung dan membangun proyek nyata—mulai dari merancang arsitektur database, mengembangkan antarmuka interaktif, hingga menghubungkan sensor perangkat keras ke cloud.',
  ],
  location: 'Indonesia',
  availability: 'Terbuka untuk kolaborasi & pembelajaran proyek',
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'SMK — Jurusan Rekayasa Perangkat Lunak (RPL)',
    program: 'Software Engineering & Application Development',
    period: 'Pelajar Aktif',
    focus:
      'Mempelajari pemrograman terstruktur, pengembangan web & mobile, basis data relasional, serta integrasi perangkat lunak dengan perangkat keras.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Development',
  'Mobile Development',
  'IoT',
  'Game Development',
];

/**
 * Single source of truth untuk seluruh proyek.
 * Tambahkan atau perbarui proyek di array ini.
 */
export const PROJECTS: Project[] = [
  {
    id: 'habit-rpg',
    title: 'Habit RPG',
    shortDescription:
      'Aplikasi habit tracking dan learning management dengan konsep gamifikasi RPG.',
    fullDescription:
      'Habit RPG menggabungkan pencatatan kebiasaan harian dan manajemen belajar ke dalam mekanik permainan RPG, sehingga pengguna mendapatkan XP, level, dan progres visual saat menyelesaikan target belajar.',
    objective:
      'Meningkatkan konsistensi belajar dan pembentukan kebiasaan positif melalui sistem progres dan reward bergaya RPG.',
    features: [
      'Manajemen quest harian dan target pembelajaran',
      'Sistem XP, level karakter, dan pelacakan streak',
      'Sinkronisasi data lintas web dan mobile menggunakan Expo',
      'Penyimpanan data terstruktur dengan PostgreSQL & REST API',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Menjaga konsistensi state antara aplikasi web (React) dan mobile (Expo).',
        solution:
          'Menerapkan skema data terpusat dengan TypeScript dan REST API Node.js yang terhubung ke PostgreSQL.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Expo'],
    categories: ['Web Development', 'Mobile Development'],
    status: 'Active Development',
    thumbnail: '/images/project-habit-rpg.svg',
    // Tambahkan githubUrl atau liveUrl di sini ketika repositori/deployment publik tersedia
  },
  {
    id: 'sistem-pengawas-tanaman',
    title: 'Sistem Pengawas Tanaman',
    shortDescription:
      'Sistem monitoring tanaman berbasis IoT untuk memantau kondisi lingkungan dan kelembapan tanah.',
    fullDescription:
      'Sistem monitoring tanaman terintegrasi yang membaca data kelembapan tanah, suhu/kelembapan udara (DHT11), serta intensitas cahaya (BH1750) menggunakan mikrokontroler ESP32 dan menampilkannya pada dashboard React melalui Firebase.',
    objective:
      'Membantu pemantauan kondisi lingkungan tanaman secara real-time agar perawatan lebih terukur dan tepat waktu.',
    features: [
      'Pembacaan sensor suhu & kelembapan udara (DHT11)',
      'Pengukuran intensitas cahaya sekitar menggunakan sensor BH1750',
      'Monitoring kelembapan tanah berbasis mikrokontroler ESP32',
      'Dashboard web React dengan sinkronisasi data real-time Firebase',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Menjaga pembacaan sensor tetap stabil dan terkirim konsisten ke dashboard web.',
        solution:
          'Mengatur interval pembacaan pada ESP32 serta menyelaraskan struktur data realtime di Firebase.',
      },
    ],
    technologies: ['ESP32', 'React', 'Firebase', 'DHT11', 'BH1750'],
    categories: ['IoT', 'Web Development'],
    status: 'Experiment',
    thumbnail: '/images/project-plant-iot.svg',
  },
  {
    id: 'sang-knight',
    title: 'Sang Knight',
    shortDescription: 'Proyek game RPG 2D dengan perspektif top-down.',
    fullDescription:
      'Eksplorasi pengembangan game 2D RPG dengan sudut pandang top-down menggunakan Godot Engine dan GDScript, berfokus pada pergerakan karakter, interaksi dunia game, dan fondasi mekanik pertarungan.',
    objective:
      'Mempelajari arsitektur node, state machine karakter, dan logika gameplay 2D di Godot Engine.',
    features: [
      'Kontrol pergerakan karakter 2D top-down yang responsif',
      'Struktur scene modular berbasis node Godot Engine',
      'Implementasi logika gameplay menggunakan GDScript',
    ],
    challengesAndSolutions: [
      {
        challenge: 'Mengelola transisi state karakter agar pergerakan dan aksi terasa halus.',
        solution:
          'Memisahkan logika input, animasi, dan state karakter ke dalam skrip GDScript yang terstruktur.',
      },
    ],
    technologies: ['Godot Engine', 'GDScript'],
    categories: ['Game Development'],
    status: 'Active Development',
    thumbnail: '/images/project-sang-knight.svg',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML', iconKey: 'html', description: 'Struktur semantik & aksesibilitas web' },
      { name: 'CSS', iconKey: 'css', description: 'Layout modern, responsive & animasi' },
      { name: 'JavaScript', iconKey: 'javascript', description: 'Logika interaktif & DOM/Web API' },
      { name: 'TypeScript', iconKey: 'typescript', description: 'Type-safe frontend & backend' },
      { name: 'React', iconKey: 'react', description: 'Komponen UI modular & state management' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', iconKey: 'nodejs', description: 'Runtime server & layanan API' },
      { name: 'Laravel', iconKey: 'laravel', description: 'Framework web MVC berbasis PHP' },
      { name: 'PHP', iconKey: 'php', description: 'Pengembangan logika server-side' },
      { name: 'REST API', iconKey: 'api', description: 'Integrasi endpoint & pertukaran data' },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'PostgreSQL', iconKey: 'postgresql', description: 'Basis data relasional terstruktur' },
      { name: 'Firebase', iconKey: 'firebase', description: 'Realtime database & sinkronisasi IoT' },
    ],
  },
  {
    category: 'Tools & Others',
    items: [
      { name: 'Git', iconKey: 'git', description: 'Version control & manajemen branch' },
      { name: 'GitHub', iconKey: 'github', description: 'Kolaborasi kode & dokumentasi proyek' },
      { name: 'MapLibre', iconKey: 'maplibre', description: 'Rendering peta vektor berbasis WebGL' },
      { name: 'Godot', iconKey: 'godot', description: 'Pengembangan game 2D dengan GDScript' },
      { name: 'ESP32', iconKey: 'esp32', description: 'Mikrokontroler Wi-Fi untuk sistem IoT' },
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'issic-2026',
    fileUrl: '/certificates/sertifikat-issic-2026.pdf',
    credentialId: '16.11.28/UN32.10.1/KM/2026',
  },
  {
    id: 'dicoding-fabric-2026',
    fileUrl: '/certificates/sertifikat-dicoding-fabric.pdf',
    verifyUrl: 'https://www.dicoding.com/certificates/2VX3088DQXYQ',
    credentialId: '2VX3088DQXYQ',
  },
  {
    id: 'hitc-2025',
    fileUrl: '/certificates/sertifikat-hitc-2025.jpg',
    credentialId: '099/PANPEL-HITC/HIMASI.FST/UNIPDU/A-38/II/2025',
  },
];

// Hitung jumlah teknologi unik yang dieksplorasi secara otomatis dari SKILL_GROUPS
const totalTechnologiesExplored = SKILL_GROUPS.reduce(
  (total, group) => total + group.items.length,
  0
);

/**
 * Statistik nyata — dapat diperbarui langsung sesuai pencapaian terbaru.
 */
export const STATS: StatItem[] = [
  {
    label: 'Total Projects',
    value: PROJECTS.length,
    helper: 'Proyek terdokumentasi di portfolio',
  },
  {
    label: 'Certificates',
    value: CERTIFICATES.length,
    helper: 'Sertifikat lomba & kompetensi resmi',
  },
  {
    label: 'Technologies Explored',
    value: totalTechnologiesExplored,
    helper: 'Frontend, Backend, Database & IoT',
  },
];

export const INTERESTS = [
  'Eksplorasi Arsitektur Web & Mobile',
  'Integrasi Mikrokontroler ESP32 & Sensor',
  'Pemetaan Digital & Visualisasi Data',
  'Desain Mekanik Game 2D Top-Down',
];

export const FEATURED_TRACK: MusicTrack = {
  title: 'Midnight Orbit',
  artist: 'Teguh Coding Session',
  albumCover: '/images/album-cover.svg',
  audioSrc: '/audio/midnight-orbit.wav',
  durationSeconds: 26,
};

/**
 * Tautan sosial & kontak resmi.
 * Isi `href` dan `handle` dengan akun/email asli Anda sebelum deployment.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    label: 'GitHub',
    href: 'https://github.com/teguh3130',
    handle: '@teguh3130',
  },
  {
    name: 'Instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/tetap_teguhdong/',
    handle: '@tetap_teguhdong',
  },
  {
    name: 'TikTok',
    label: 'TikTok',
    href: 'https://www.tiktok.com/@akumahmasihbelajar',
    handle: '@akumahmasihbelajar',
  },
  {
    name: 'Email',
    label: 'Email',
    href: 'mailto:teguhdwi3581@gmail.com',
    handle: 'teguhdwi3581@gmail.com',
  },
];
