# Teguh Dwi Santoso — Personal Developer Portfolio

Website personal portfolio bertema **Dark Space Developer Portfolio** milik **Teguh Dwi Santoso**, pelajar SMK jurusan **Rekayasa Perangkat Lunak (RPL)** yang berfokus pada pengembangan web, mobile, Internet of Things (IoT), dan game 2D.

---

## Fitur Utama

- **Space Visual & Starfield Canvas**
  Latar belakang partikel bintang bergerak halus berbasis `<canvas>`, glassmorphism card, dan dukungan penuh `prefers-reduced-motion`.
- **Hanging Developer ID Card**
  Kartu identitas developer berorientasi portrait yang menggantung pada tali lanyard dan klip pengait dengan animasi ayunan halus serta respons perspektif 3D interaktif.
- **Theme Switcher (`Dark` / `Light` / `Auto`)**
  Dukungan tema gelap, terang, dan otomatis mengikuti `prefers-color-scheme` sistem operasi, tersimpan di `localStorage` tanpa kedipan saat halaman dimuat ulang.
- **Language Switcher (`ID` / `EN`)**
  Pergantian bahasa Indonesia dan Inggris secara instan tanpa reload halaman menggunakan React Context, kamus terpusat, dan sinkronisasi atribut `html[lang]`.
- **Portfolio, Filter Kategori & Modal Detail**
  Menampilkan proyek pilihan (*Habit RPG*, *Sistem Pengawas Tanaman*, *Sang Knight*) dengan filter kategori (*All*, *Web Development*, *Mobile Development*, *IoT*, *Game Development*) dan modal detail lengkap.
- **Sertifikat & Pencapaian**
  Menampilkan sertifikat resmi beserta tautan dokumen dan verifikasi:
  - **Juara 2 — ISSIC 2026** (*Tim FloraTech*, Universitas Negeri Malang)
  - **Belajar Penerapan Data Science dengan Microsoft Fabric** (*Dicoding Indonesia*)
  - **Peserta Lomba Desain UI/UX — Himasi IT Competition (HITC) 2025** (*Unipdu Jombang*)
- **Download CV PDF (A4)**
  Tersedia dalam dua bahasa (`CV-Teguh-Dwi-Santoso-ID.pdf` dan `CV-Teguh-Dwi-Santoso-EN.pdf`) yang otomatis menyesuaikan bahasa aktif, lengkap dengan sumber HTML cetak A4.
- **Mini Music Player**
  Pemutar audio HTML5 `<audio>` dengan kontrol Play/Pause, Mute/Unmute, dan seek bar interaktif menggunakan trek ambient lo-fi orisinal (`public/audio/midnight-orbit.wav`), tanpa autoplay.
- **Contact Section**
  Formulir kontak dengan validasi input, integrasi `mailto:`, dan tombol salin draf pesan ke clipboard.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Linter**: Oxlint

---

## Struktur Proyek

```text
├── public/
│   ├── audio/                     # File audio untuk Mini Music Player
│   ├── certificates/              # File sertifikat resmi (PDF / JPG)
│   ├── images/                    # Foto profil & preview proyek
│   ├── CV-Teguh-Dwi-Santoso-ID.pdf
│   ├── CV-Teguh-Dwi-Santoso-EN.pdf
│   ├── cv-teguh-dwi-santoso.html
│   └── cv-teguh-dwi-santoso-en.html
└── src/
    ├── components/                # Komponen UI reusable (Navbar, ID Card, Modal, Player, dll.)
    ├── context/                   # LanguageContext untuk i18n (ID / EN)
    ├── data/                      # portfolioData.ts & translations.ts
    ├── hooks/                     # Custom hooks (useTheme, useLanguage, useActiveSection, dll.)
    ├── sections/                  # Hero, About, Portfolio, Skills, Interests, Contact
    ├── styles/                    # Design tokens & animasi global (index.css)
    └── types/                     # Definisi tipe TypeScript
```

---

## Menjalankan Secara Lokal

Pastikan **Node.js** sudah terpasang, lalu jalankan perintah berikut di root proyek:

```bash
# 1. Instal dependensi
npm install

# 2. Jalankan server development
npm run dev

# 3. Pemeriksaan tipe TypeScript & build produksi
npm run build

# 4. Pemeriksaan linter
npm run lint
```

> **Catatan Windows PowerShell:** Jika eksekusi skrip `npm.ps1` dibatasi oleh kebijakan sistem, gunakan `npm.cmd` (mis. `npm.cmd run dev`, `npm.cmd run build`, `npm.cmd run lint`).

---

## Kustomisasi Data

Seluruh konten proyek, sertifikat, keahlian, musik, dan tautan sosial dikelola secara terpusat pada:

- `src/data/portfolioData.ts` — daftar proyek, sertifikat, skills, track audio, dan `SOCIAL_LINKS`
- `src/data/translations.ts` — teks antarmuka dan deskripsi dalam Bahasa Indonesia (`id`) dan Bahasa Inggris (`en`)

---

## Kontak

- **GitHub**: [@teguh3130](https://github.com/teguh3130)
- **Instagram**: [@tetap_teguhdong](https://www.instagram.com/tetap_teguhdong/)
- **TikTok**: [@akumahmasihbelajar](https://www.tiktok.com/@akumahmasihbelajar)
- **Email**: `teguhdwi3581@gmail.com`
