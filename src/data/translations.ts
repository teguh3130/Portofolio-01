import type { ProjectCategory, ProjectStatus } from '../types/portfolio';

export type Language = 'id' | 'en';

export interface LocalizedProjectCopy {
  shortDescription: string;
  fullDescription: string;
  objective: string;
  features: string[];
  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];
}

export interface TranslationDictionary {
  nav: {
    items: Record<'home' | 'about' | 'portfolio' | 'skills' | 'contact', string>;
    ariaLabel: string;
    openMenu: string;
    closeMenu: string;
    themeLabel: string;
    languageLabel: string;
  };
  hero: {
    greeting: string;
    headlinePrefix: string;
    headlineHighlight: string;
    role: string;
    description: string;
    exploreCta: string;
    downloadCvCta: string;
    cvHref: string;
    cvFilename: string;
    connectLabel: string;
  };
  idCard: {
    portfolioLabel: string;
    developerLabel: string;
    schoolTag: string;
    verticalTag: string;
    role: string;
    footerTag: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    schoolBadge: string;
    availability: string;
    paragraphs: string[];
    focusAreas: string[];
    educationEyebrow: string;
    educationPeriod: string;
    educationInstitution: string;
    educationProgram: string;
    educationFocus: string;
    stats: {
      totalProjectsLabel: string;
      totalProjectsHelper: string;
      certificatesLabel: string;
      certificatesHelper: string;
      techExploredLabel: string;
      techExploredHelper: string;
    };
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAriaLabel: string;
    categories: Record<ProjectCategory, string>;
    statuses: Record<ProjectStatus, string>;
    detailsButton: string;
    liveDemoButton: string;
    sourceCodeButton: string;
    modal: {
      closeAriaLabel: string;
      descriptionHeading: string;
      objectiveHeading: string;
      featuresHeading: string;
      challengesHeading: string;
      challengePrefix: string;
      solutionPrefix: string;
      technologiesHeading: string;
      githubRepoButton: string;
      noLinksHintPrefix: string;
      closeButton: string;
    };
    projects: Record<string, LocalizedProjectCopy>;
    certificatesSection: {
      heading: string;
      viewFileButton: string;
      verifyButton: string;
      items: Record<
        string,
        {
          title: string;
          badge: string;
          issuer: string;
          date: string;
          description: string;
        }
      >;
    };
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: Record<'Frontend' | 'Backend' | 'Database' | 'Tools & Others', string>;
    descriptions: Record<string, string>;
  };
  interests: {
    eyebrow: string;
    title: string;
    subtitle: string;
    heading: string;
    items: string[];
  };
  musicPlayer: {
    label: string;
    statusNoAudio: string;
    statusPlaying: string;
    statusPaused: string;
    playAria: string;
    pauseAria: string;
    seekAria: string;
    noAudioTooltip: string;
    noAudioHintPrefix: string;
    noAudioHintMiddle: string;
    noAudioHintSuffix: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    heading: string;
    description: string;
    unlinkedStatus: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      errors: {
        nameRequired: string;
        emailRequired: string;
        emailInvalid: string;
        subjectRequired: string;
        messageMin: string;
      };
      statusTitle: string;
      statusDescription: string;
      sendEmailButton: string;
      copyDraftButton: string;
      copiedButton: string;
      draftGreeting: string;
    };
  };
  footer: {
    tagline: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  id: {
    nav: {
      items: {
        home: 'Home',
        about: 'About',
        portfolio: 'Portfolio',
        skills: 'Skills',
        contact: 'Contact',
      },
      ariaLabel: 'Navigasi utama',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      themeLabel: 'Tema',
      languageLabel: 'Bahasa',
    },
    hero: {
      greeting: 'Welcome to My Portfolio',
      headlinePrefix: 'Building Digital',
      headlineHighlight: 'Experiences',
      role: 'Software Developer',
      description:
        'Pelajar SMK jurusan Rekayasa Perangkat Lunak yang antusias membangun aplikasi web, mobile, sistem IoT, dan mengeksplorasi teknologi baru melalui proyek nyata.',
      exploreCta: "Let's Explore",
      downloadCvCta: 'Download CV',
      cvHref: '/CV-Teguh-Dwi-Santoso-ID.pdf',
      cvFilename: 'CV-Teguh-Dwi-Santoso-ID.pdf',
      connectLabel: 'Terhubung:',
    },
    idCard: {
      portfolioLabel: 'PORTFOLIO',
      developerLabel: 'DEVELOPER',
      schoolTag: 'RPL',
      verticalTag: 'SOFTWARE DEV',
      role: 'Software Developer',
      footerTag: 'PORTFOLIO // ID',
    },
    about: {
      eyebrow: 'About Me',
      title: 'Mengenal Lebih Dekat',
      subtitle:
        'Belajar melalui eksperimen langsung dan membangun solusi nyata di dunia perangkat lunak.',
      schoolBadge: 'SMK • Rekayasa Perangkat Lunak (RPL)',
      availability: 'Terbuka untuk kolaborasi & pembelajaran proyek',
      paragraphs: [
        'Halo, saya Teguh Dwi Santoso, seorang pelajar SMK jurusan Rekayasa Perangkat Lunak (RPL) yang memiliki ketertarikan mendalam pada software engineering, web development, mobile development, Internet of Things (IoT), dan game development.',
        'Saya percaya cara terbaik memahami teknologi adalah melalui eksperimen langsung dan membangun proyek nyata—mulai dari merancang arsitektur database, mengembangkan antarmuka interaktif, hingga menghubungkan sensor perangkat keras ke cloud.',
      ],
      focusAreas: [
        'Software Engineering',
        'Web Development',
        'Mobile Development',
        'Internet of Things (IoT)',
        'Game Development',
      ],
      educationEyebrow: 'Pendidikan',
      educationPeriod: 'Pelajar Aktif',
      educationInstitution: 'SMK — Jurusan Rekayasa Perangkat Lunak (RPL)',
      educationProgram: 'Software Engineering & Application Development',
      educationFocus:
        'Mempelajari pemrograman terstruktur, pengembangan web & mobile, basis data relasional, serta integrasi perangkat lunak dengan perangkat keras.',
      stats: {
        totalProjectsLabel: 'Total Projects',
        totalProjectsHelper: 'Proyek terdokumentasi di portfolio',
        certificatesLabel: 'Certificates',
        certificatesHelper: 'Sertifikat lomba & kompetensi resmi',
        techExploredLabel: 'Technologies Explored',
        techExploredHelper: 'Frontend, Backend, Database & IoT',
      },
    },
    portfolio: {
      eyebrow: 'Portfolio',
      title: 'Proyek & Eksplorasi',
      subtitle:
        'Kumpulan proyek pengembangan perangkat lunak, aplikasi mobile, sistem IoT, dan game 2D.',
      filterAriaLabel: 'Filter kategori proyek',
      categories: {
        All: 'All',
        'Web Development': 'Web Development',
        'Mobile Development': 'Mobile Development',
        IoT: 'IoT',
        'Game Development': 'Game Development',
      },
      statuses: {
        'Active Development': 'Active Development',
        Completed: 'Completed',
        Experiment: 'Experiment',
      },
      detailsButton: 'Details',
      liveDemoButton: 'Live Demo',
      sourceCodeButton: 'Source Code',
      modal: {
        closeAriaLabel: 'Tutup detail proyek',
        descriptionHeading: 'Deskripsi Proyek',
        objectiveHeading: 'Tujuan Proyek',
        featuresHeading: 'Fitur Utama',
        challengesHeading: 'Tantangan & Solusi',
        challengePrefix: 'Tantangan',
        solutionPrefix: 'Solusi',
        technologiesHeading: 'Teknologi yang Digunakan',
        githubRepoButton: 'GitHub Repository',
        noLinksHintPrefix: 'Repositori GitHub & Live Demo dapat ditautkan melalui',
        closeButton: 'Tutup',
      },
      projects: {
        'habit-rpg': {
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
              challenge:
                'Menjaga konsistensi state antara aplikasi web (React) dan mobile (Expo).',
              solution:
                'Menerapkan skema data terpusat dengan TypeScript dan REST API Node.js yang terhubung ke PostgreSQL.',
            },
          ],
        },
        'sistem-pengawas-tanaman': {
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
              challenge:
                'Menjaga pembacaan sensor tetap stabil dan terkirim konsisten ke dashboard web.',
              solution:
                'Mengatur interval pembacaan pada ESP32 serta menyelaraskan struktur data realtime di Firebase.',
            },
          ],
        },
        'sang-knight': {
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
              challenge:
                'Mengelola transisi state karakter agar pergerakan dan aksi terasa halus.',
              solution:
                'Memisahkan logika input, animasi, dan state karakter ke dalam skrip GDScript yang terstruktur.',
            },
          ],
        },
      },
      certificatesSection: {
        heading: 'Sertifikat & Pencapaian',
        viewFileButton: 'Lihat Sertifikat',
        verifyButton: 'Verifikasi',
        items: {
          'issic-2026': {
            title: 'Juara 2 — ISSIC 2026 (Tim FloraTech)',
            badge: 'Juara 2',
            issuer: 'Universitas Negeri Malang • HMPS TRSE',
            date: '18 September – 14 November 2026',
            description:
              'Meraih Juara 2 kategori Junior Smart IoT Innovations for Real-World Solutions sebagai Ketua Tim FloraTech pada ajang IoT Smart Solution Innovation Challenge (ISSIC) 2026.',
          },
          'dicoding-fabric-2026': {
            title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
            badge: 'Kompetensi',
            issuer: 'Dicoding Indonesia',
            date: '07 Agustus 2026 (Berlaku s.d. 07 Agustus 2029)',
            description:
              'Sertifikat kompetensi kelulusan kelas analitik end-to-end, eksplorasi data, Data Wrangler, pelatihan model MLflow, dan batch prediction di Microsoft Fabric.',
          },
          'hitc-2025': {
            title: 'Himasi IT Competition (HITC) 2025',
            badge: 'Peserta UI/UX',
            issuer: 'HIMASI FST Unipdu Jombang',
            date: '26 Februari 2025',
            description:
              'Peserta kategori Lomba Desain UI/UX Tingkat Umum Se-Jawa Timur dengan tema "Peace of Mind: Smart Solutions for Mental Health".',
          },
        },
      },
    },
    skills: {
      eyebrow: 'Tech Stack',
      title: 'Teknologi & Alat Kerja',
      subtitle:
        'Teknologi yang saya gunakan dan eksplorasi dalam membangun aplikasi web, mobile, IoT, dan game.',
      categories: {
        Frontend: 'Frontend',
        Backend: 'Backend',
        Database: 'Database',
        'Tools & Others': 'Tools & Others',
      },
      descriptions: {
        html: 'Struktur semantik & aksesibilitas web',
        css: 'Layout modern, responsive & animasi',
        javascript: 'Logika interaktif & DOM/Web API',
        typescript: 'Type-safe frontend & backend',
        react: 'Komponen UI modular & state management',
        nodejs: 'Runtime server & layanan API',
        laravel: 'Framework web MVC berbasis PHP',
        php: 'Pengembangan logika server-side',
        api: 'Integrasi endpoint & pertukaran data',
        postgresql: 'Basis data relasional terstruktur',
        firebase: 'Realtime database & sinkronisasi IoT',
        git: 'Version control & manajemen branch',
        github: 'Kolaborasi kode & dokumentasi proyek',
        maplibre: 'Rendering peta vektor berbasis WebGL',
        godot: 'Pengembangan game 2D dengan GDScript',
        esp32: 'Mikrokontroler Wi-Fi untuk sistem IoT',
      },
    },
    interests: {
      eyebrow: 'Beyond Code',
      title: 'Aktivitas & Minat Personal',
      subtitle:
        'Hal-hal yang menemani proses belajar dan eksperimen teknologi sehari-hari.',
      heading: 'Topik yang Sedang Dieksplorasi',
      items: [
        'Eksplorasi Arsitektur Web & Mobile',
        'Integrasi Mikrokontroler ESP32 & Sensor',
        'Pemetaan Digital & Visualisasi Data',
        'Desain Mekanik Game 2D Top-Down',
      ],
    },
    musicPlayer: {
      label: 'Music Player',
      statusNoAudio: 'No Audio File',
      statusPlaying: 'Playing',
      statusPaused: 'Paused',
      playAria: 'Putar musik',
      pauseAria: 'Jeda musik',
      seekAria: 'Progress pemutaran lagu',
      noAudioTooltip: 'Tambahkan file audio asli di portfolioData.ts untuk memutar',
      noAudioHintPrefix: 'Siap memutar file audio asli. Letakkan file MP3/OGG di',
      noAudioHintMiddle: 'dan isi',
      noAudioHintSuffix: 'di',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Mari Terhubung',
      subtitle:
        'Terbuka untuk diskusi proyek, kolaborasi belajar, maupun pertukaran ide teknologi.',
      heading: "Let's Build Something Together",
      description:
        'Punya ide proyek web, mobile, IoT, atau sekadar ingin berdiskusi seputar rekayasa perangkat lunak? Silakan hubungi melalui kanal resmi yang tersedia atau siapkan pesan melalui formulir di samping.',
      unlinkedStatus: 'Belum ditautkan',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Nama lengkap Anda',
        emailLabel: 'Email',
        emailPlaceholder: 'nama@email.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Topik diskusi atau proyek',
        messageLabel: 'Message',
        messagePlaceholder: 'Tuliskan pesan Anda di sini...',
        submitButton: 'Send Message',
        errors: {
          nameRequired: 'Nama wajib diisi.',
          emailRequired: 'Email wajib diisi.',
          emailInvalid: 'Format email tidak valid.',
          subjectRequired: 'Subjek pesan wajib diisi.',
          messageMin: 'Pesan minimal 10 karakter.',
        },
        statusTitle:
          'Validasi formulir berhasil, namun layanan pengiriman pesan belum aktif.',
        statusDescription:
          'Pesan tidak dikirim ke server karena backend pengiriman email dan alamat tujuan belum dikonfigurasi.',
        sendEmailButton: 'Kirim via Aplikasi Email',
        copyDraftButton: 'Salin Draf Pesan',
        copiedButton: 'Draf Tersalin',
        draftGreeting: 'Halo Teguh,',
      },
    },
    footer: {
      tagline: 'Space Developer Portfolio',
      backToTop: 'Kembali ke Atas',
    },
  },
  en: {
    nav: {
      items: {
        home: 'Home',
        about: 'About',
        portfolio: 'Portfolio',
        skills: 'Skills',
        contact: 'Contact',
      },
      ariaLabel: 'Main navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      themeLabel: 'Theme',
      languageLabel: 'Language',
    },
    hero: {
      greeting: 'Welcome to My Portfolio',
      headlinePrefix: 'Building Digital',
      headlineHighlight: 'Experiences',
      role: 'Software Developer',
      description:
        'A Software Engineering (RPL) vocational high school student passionate about building web and mobile applications, IoT systems, and exploring new technologies through real-world projects.',
      exploreCta: "Let's Explore",
      downloadCvCta: 'Download CV',
      cvHref: '/CV-Teguh-Dwi-Santoso-EN.pdf',
      cvFilename: 'CV-Teguh-Dwi-Santoso-EN.pdf',
      connectLabel: 'Connect:',
    },
    idCard: {
      portfolioLabel: 'PORTFOLIO',
      developerLabel: 'DEVELOPER',
      schoolTag: 'RPL',
      verticalTag: 'SOFTWARE DEV',
      role: 'Software Developer',
      footerTag: 'PORTFOLIO // ID',
    },
    about: {
      eyebrow: 'About Me',
      title: 'Getting to Know Me',
      subtitle:
        'Learning through hands-on experimentation and building practical software solutions.',
      schoolBadge: 'Vocational High School • Software Engineering (RPL)',
      availability: 'Open to collaboration & project-based learning',
      paragraphs: [
        "Hi, I'm Teguh Dwi Santoso, a Software Engineering (RPL) vocational high school student with a strong interest in software engineering, web development, mobile development, Internet of Things (IoT), and game development.",
        'I believe the best way to understand technology is through direct experimentation and building real projects—from designing database architectures and crafting interactive interfaces to connecting hardware sensors to the cloud.',
      ],
      focusAreas: [
        'Software Engineering',
        'Web Development',
        'Mobile Development',
        'Internet of Things (IoT)',
        'Game Development',
      ],
      educationEyebrow: 'Education',
      educationPeriod: 'Active Student',
      educationInstitution: 'SMK — Software Engineering (RPL)',
      educationProgram: 'Software Engineering & Application Development',
      educationFocus:
        'Studying structured programming, web and mobile development, relational databases, and integrating software with hardware systems.',
      stats: {
        totalProjectsLabel: 'Total Projects',
        totalProjectsHelper: 'Documented projects in portfolio',
        certificatesLabel: 'Certificates',
        certificatesHelper: 'Verified competition & course certificates',
        techExploredLabel: 'Technologies Explored',
        techExploredHelper: 'Frontend, Backend, Database & IoT',
      },
    },
    portfolio: {
      eyebrow: 'Portfolio',
      title: 'Projects & Explorations',
      subtitle:
        'A collection of software engineering, mobile app, IoT system, and 2D game projects.',
      filterAriaLabel: 'Filter projects by category',
      categories: {
        All: 'All',
        'Web Development': 'Web Development',
        'Mobile Development': 'Mobile Development',
        IoT: 'IoT',
        'Game Development': 'Game Development',
      },
      statuses: {
        'Active Development': 'Active Development',
        Completed: 'Completed',
        Experiment: 'Experiment',
      },
      detailsButton: 'Details',
      liveDemoButton: 'Live Demo',
      sourceCodeButton: 'Source Code',
      modal: {
        closeAriaLabel: 'Close project details',
        descriptionHeading: 'Project Overview',
        objectiveHeading: 'Project Objective',
        featuresHeading: 'Key Features',
        challengesHeading: 'Challenges & Solutions',
        challengePrefix: 'Challenge',
        solutionPrefix: 'Solution',
        technologiesHeading: 'Technologies Used',
        githubRepoButton: 'GitHub Repository',
        noLinksHintPrefix: 'GitHub Repository & Live Demo links can be added in',
        closeButton: 'Close',
      },
      projects: {
        'habit-rpg': {
          shortDescription:
            'A habit tracking and learning management app designed with RPG gamification.',
          fullDescription:
            'Habit RPG combines daily habit tracking and study management into RPG game mechanics, rewarding users with XP, character levels, and visual progress as they complete learning goals.',
          objective:
            'Encourage consistent study habits and positive daily routines through an RPG-inspired progression and reward system.',
          features: [
            'Daily quest and learning target management',
            'XP, character leveling, and streak tracking system',
            'Cross-platform web and mobile sync powered by Expo',
            'Structured persistence with PostgreSQL & REST API',
          ],
          challengesAndSolutions: [
            {
              challenge:
                'Keeping state consistent between the React web app and the Expo mobile app.',
              solution:
                'Designed a shared TypeScript data schema backed by a Node.js REST API connected to PostgreSQL.',
            },
          ],
        },
        'sistem-pengawas-tanaman': {
          shortDescription:
            'An IoT-based plant monitoring system for tracking environmental conditions and soil moisture.',
          fullDescription:
            'An integrated plant monitoring system that reads soil moisture, air temperature and humidity (DHT11), and light intensity (BH1750) using an ESP32 microcontroller, streaming live data to a React dashboard via Firebase.',
          objective:
            'Enable real-time monitoring of plant environment conditions so care and watering are more measurable and timely.',
          features: [
            'Ambient temperature & humidity sensing (DHT11)',
            'Light intensity measurement using the BH1750 sensor',
            'Soil moisture monitoring driven by an ESP32 microcontroller',
            'React web dashboard with real-time Firebase synchronization',
          ],
          challengesAndSolutions: [
            {
              challenge:
                'Maintaining stable sensor readings and reliable delivery to the web dashboard.',
              solution:
                'Tuned ESP32 sampling intervals and structured real-time data paths in Firebase.',
            },
          ],
        },
        'sang-knight': {
          shortDescription: 'A 2D RPG game project built with a top-down perspective.',
          fullDescription:
            'An exploration in 2D top-down RPG game development using Godot Engine and GDScript, focusing on character movement, world interaction, and core combat mechanics.',
          objective:
            'Learn node architecture, character state machines, and 2D gameplay logic in Godot Engine.',
          features: [
            'Responsive 2D top-down character movement controls',
            'Modular scene structure built on Godot Engine nodes',
            'Gameplay logic implemented in GDScript',
          ],
          challengesAndSolutions: [
            {
              challenge:
                'Managing character state transitions so movement and actions feel smooth.',
              solution:
                'Separated input handling, animation triggers, and character state into clean GDScript modules.',
            },
          ],
        },
      },
      certificatesSection: {
        heading: 'Certificates & Achievements',
        viewFileButton: 'View Certificate',
        verifyButton: 'Verify',
        items: {
          'issic-2026': {
            title: '2nd Place — ISSIC 2026 (Team FloraTech)',
            badge: '2nd Place',
            issuer: 'Universitas Negeri Malang • HMPS TRSE',
            date: 'September 18 – November 14, 2026',
            description:
              'Awarded 2nd Place in the Junior Smart IoT Innovations for Real-World Solutions category as Team Leader of FloraTech at the IoT Smart Solution Innovation Challenge (ISSIC) 2026.',
          },
          'dicoding-fabric-2026': {
            title: 'Data Science Implementation with Microsoft Fabric',
            badge: 'Course',
            issuer: 'Dicoding Indonesia',
            date: 'August 07, 2026 (Valid until August 07, 2029)',
            description:
              'Certificate of graduation covering end-to-end analytics, notebook exploration, Data Wrangler preprocessing, MLflow model tracking, and batch prediction in Microsoft Fabric.',
          },
          'hitc-2025': {
            title: 'Himasi IT Competition (HITC) 2025',
            badge: 'UI/UX Participant',
            issuer: 'HIMASI FST Unipdu Jombang',
            date: 'February 26, 2025',
            description:
              'Participant in the East Java UI/UX Design Competition under the theme "Peace of Mind: Smart Solutions for Mental Health".',
          },
        },
      },
    },
    skills: {
      eyebrow: 'Tech Stack',
      title: 'Technologies & Tools',
      subtitle:
        'Technologies I work with and explore across web, mobile, IoT, and game development.',
      categories: {
        Frontend: 'Frontend',
        Backend: 'Backend',
        Database: 'Database',
        'Tools & Others': 'Tools & Others',
      },
      descriptions: {
        html: 'Semantic markup & web accessibility',
        css: 'Modern layouts, responsive design & motion',
        javascript: 'Interactive logic & DOM/Web APIs',
        typescript: 'Type-safe frontend & backend code',
        react: 'Modular UI components & state management',
        nodejs: 'Server runtime & API services',
        laravel: 'PHP-based MVC web framework',
        php: 'Server-side application logic',
        api: 'Endpoint integration & data exchange',
        postgresql: 'Structured relational database',
        firebase: 'Realtime database & IoT synchronization',
        git: 'Version control & branch workflows',
        github: 'Code collaboration & project hosting',
        maplibre: 'WebGL-powered vector map rendering',
        godot: '2D game development with GDScript',
        esp32: 'Wi-Fi microcontroller for IoT systems',
      },
    },
    interests: {
      eyebrow: 'Beyond Code',
      title: 'Activities & Personal Interests',
      subtitle:
        'Topics and creative experiments that accompany my daily learning routine.',
      heading: 'Currently Exploring',
      items: [
        'Web & Mobile Architecture Exploration',
        'ESP32 Microcontroller & Sensor Integration',
        'Digital Mapping & Data Visualization',
        '2D Top-Down Game Mechanics Design',
      ],
    },
    musicPlayer: {
      label: 'Music Player',
      statusNoAudio: 'No Audio File',
      statusPlaying: 'Playing',
      statusPaused: 'Paused',
      playAria: 'Play music',
      pauseAria: 'Pause music',
      seekAria: 'Track playback progress',
      noAudioTooltip: 'Add a real audio file in portfolioData.ts to enable playback',
      noAudioHintPrefix: 'Ready for a real audio file. Place an MP3/OGG file in',
      noAudioHintMiddle: 'and set',
      noAudioHintSuffix: 'in',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Get in Touch',
      subtitle:
        'Open to project discussions, collaborative learning, and exchanging ideas about technology.',
      heading: "Let's Build Something Together",
      description:
        'Have an idea for a web, mobile, or IoT project, or want to discuss software engineering? Reach out through any official channel below or prepare a message using the form.',
      unlinkedStatus: 'Not linked yet',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project or discussion topic',
        messageLabel: 'Message',
        messagePlaceholder: 'Write your message here...',
        submitButton: 'Send Message',
        errors: {
          nameRequired: 'Name is required.',
          emailRequired: 'Email is required.',
          emailInvalid: 'Please enter a valid email address.',
          subjectRequired: 'Subject is required.',
          messageMin: 'Message must be at least 10 characters.',
        },
        statusTitle:
          'Form validation passed, but the email delivery service is not active yet.',
        statusDescription:
          'Your message was not sent to a server because the backend mailer and recipient email are not configured yet.',
        sendEmailButton: 'Send via Email App',
        copyDraftButton: 'Copy Message Draft',
        copiedButton: 'Draft Copied',
        draftGreeting: 'Hi Teguh,',
      },
    },
    footer: {
      tagline: 'Space Developer Portfolio',
      backToTop: 'Back to Top',
    },
  },
};
