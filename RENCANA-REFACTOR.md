# Rencana Refactor Multi-Tema & Perombakan Tema Professional

Dokumen ini menyimpan rencana arsitektur untuk memisahkan seluruh data portofolio ke satu sumber terpusat (`Single Source of Truth`) sebagai fondasi 3 tema dengan layout berbeda (`professional`, `ironman`, `barcelona`), serta merombak total tema utama `professional` agar tajam, modern, dan siap dipindai rekruter dalam 15 detik.

## 1. Arsitektur Target

```text
src/
├── data/
│   └── portfolioData.ts        # Single Source of Truth (profil, proyek, skill per peran, pengalaman, riset)
├── context/
│   └── ThemeContext.tsx        # State global activeTheme: 'professional' | 'ironman' | 'barcelona' (default: 'professional')
├── components/
│   └── ThemeNavbar.tsx         # Navbar bersih dengan switcher 3 tema yang tidak mengganggu
└── themes/
    ├── professional/           # Layout modular tema utama rekruter
    │   ├── ProfessionalTheme.tsx
    │   ├── HeroSection.tsx
    │   ├── CaseStudyProjects.tsx
    │   ├── SkillsMatrix.tsx
    │   ├── ExperienceResearch.tsx
    │   └── ContactFooter.tsx
    ├── ironman/
    │   └── IronManTheme.tsx    # Wrapper layout tersendiri tema Iron Man
    └── barcelona/
        └── BarcelonaTheme.tsx  # Wrapper layout tersendiri tema FC Barcelona
```

## 2. Aturan Refactor Data (`src/data/portfolioData.ts`)

1. **Ekstraksi Konten Terpusat**:
   - Memindahkan seluruh teks profil, headline, bio, pengalaman kerja (`PT Ragdalion Revolusi Industri`, `Slog Polri`), data riset (*Self-Healing Selenium* & *Anugrah Jaya POS*), daftar proyek, tech stack, tautan sosial media, dan CV dari komponen JSX ke `src/data/portfolioData.ts`.
2. **Skema Studi Kasus Proyek**:
   - Setiap objek proyek memiliki struktur standar: `slug`, `title`, `category`, `role`, `problem`, `solution`, `impact`, `techStack`, `repoUrl`, `liveUrl`, dan `image` (ditambah detail kontribusi dan batasan untuk halaman `/projects/[slug]`).
3. **Kategorisasi Skills Berdasarkan Peran**:
   - `frontend`, `backend`, `qaAutomation`, `analysisDelivery`, dan `tools` agar mudah dipetakan ke tema lain.
4. **State Tema Global**:
   - `activeTheme` bernilai `'professional' | 'ironman' | 'barcelona'` dengan nilai bawaan selalu `'professional'`.

## 3. Rencana Perombakan UI Tema Professional

1. **Gaya Visual & Anti-Generic Design**:
   - Layout modular bersih yang fokus pada keterbacaan cepat tanpa gradasi neon berlebihan, tanpa shadow tebal kaku, dan tanpa teks klise.
2. **Warna & Tipografi**:
   - Palet netral tegas (`slate` / `zinc`) dengan maksimal 1 warna aksen dan rasio kontras WCAG AA terverifikasi, serta hierarki ukuran font yang jelas antara heading, subheading, dan body text.
3. **Above the Fold (Hero Section 15-Detik)**:
   - Headline berbasis *value* (bukan sekadar sapaan nama),
   - Ringkasan singkat fokus keahlian,
   - Baris tombol CTA utama yang jelas: `Download CV`, `GitHub`, `LinkedIn`, dan `Contact`.
4. **Kartu Proyek Berbasis Studi Kasus**:
   - Menampilkan alur ringkas **Masalah -> Solusi -> Dampak** beserta badge `techStack` yang rapi dan tautan detail studi kasus.
5. **Responsiveness & Micro-Interaction**:
   - Padding, margin, dan alignment konsisten di desktop, tablet, hingga mobile, ditambah *hover state* ringan tanpa membebani performa loading.

## 4. Daftar File yang Akan Disentuh Saat Eksekusi Nanti

- **Dibuat baru**:
  - `src/data/portfolioData.ts`
  - `src/context/ThemeContext.tsx`
  - `src/components/ThemeNavbar.tsx`
  - `src/themes/professional/*`
  - `src/themes/ironman/IronManTheme.tsx`
  - `src/themes/barcelona/BarcelonaTheme.tsx`
- **Diperbarui**:
  - `app/layout.tsx`
  - `app/page.tsx`
  - `app/projects/[slug]/page.tsx`
  - `app/globals.css`
  - `DESIGN.md`

## 5. Tiga Keputusan Sebelum Eksekusi Kode

1. **Pola Grid Tema Professional**: Memilih antara **Layout Modular Bersih** (sesuai aturan `antislop` R-05) atau *override* memakai **Bento Grid**.
2. **URL LinkedIn & File CV**: Mengisi URL LinkedIn dan file CV PDF asli, atau menampilkan label jujur *Coming soon* sampai datanya tersedia.
3. **Isi Awal `ironman` & `barcelona`**: Menggunakan *placeholder layout* sementara sesuai brief baru agar fokus merampungkan `professional` lebih dulu, atau memigrasikan tampilan edisi Iron Man & Barcelona yang sudah ada ke dalam `src/themes/`.
