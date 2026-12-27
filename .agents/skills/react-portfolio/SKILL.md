---
name: react-portfolio
description: Build, design, animate, and verify an interactive personal portfolio website in React 19 + Vite (Tailwind CSS v4, motion/Framer Motion, lucide-react, optional 3D). Use when the user asks to create, redesign, add sections to, or animate a React portfolio website.
---

# Interactive React Portfolio Workflow

Panduan standar untuk merancang, mengode, menganimasikan, dan memverifikasi website portofolio interaktif berbasis **React 19 + Vite** di workspace ini.

> **Tip**: Saat menulis HTML/CSS/JS klien modern (animasi scroll, transisi, aksesibilitas, layout responsif), aktifkan juga skill **`modern-web-guidance`** agar pola yang dipakai selalu up-to-date.

## 1. Tech Stack & Arsitektur

- **Core**: React 19 + Vite (template project ini).
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite` + `tailwindcss`) dengan CSS variables untuk token warna, tipografi, dan tema (dark/light mode).
- **Animasi & Micro-interactions**: `motion` (Framer Motion) — utamakan animasi `transform` dan `opacity` untuk performa 60 fps.
- **Ikon**: `lucide-react`.
- **Opsional (3D / Creative Coding)**: `three`, `@react-three/fiber`, `@react-three/drei` hanya jika user secara eksplisit meminta elemen 3D interaktif.

### Struktur Folder yang Disarankan

```text
src/
├── components/
│   ├── Navbar.jsx        # Navigasi sticky + mobile drawer + toggle tema
│   ├── Hero.jsx          # Headline kuat, CTA, dan visual interaktif
│   ├── About.jsx         # Bio singkat + statistik/highlight
│   ├── Skills.jsx        # Grid tech stack dengan kategori & hover state
│   ├── Projects.jsx      # Showcase filterable + modal detail proyek
│   ├── Experience.jsx    # Timeline pengalaman / pendidikan
│   ├── Contact.jsx       # Form kontak tervalidasi + tautan sosial
│   └── Footer.jsx
├── data/
│   └── portfolio.js      # Semua konten teks, proyek, skill, dan tautan
├── App.jsx               # Merangkai section + MotionConfig
├── index.css             # Konfigurasi Tailwind v4 + design tokens
└── main.jsx
```

## 2. Pilihan Gaya Visual (Pilih Satu Bersama User)

1. **Modern Minimalis + Animasi Halus**: Ruang kosong lega, tipografi kontras tinggi, scroll reveal lembut, aksen warna tunggal.
2. **Bento Grid / Glassmorphism**: Grid kartu asimetris, `backdrop-blur`, hover border glow, filter interaktif dengan `layoutId`.
3. **3D / Creative Coding**: Canvas 3D ringan di Hero (lazy-loaded dengan `React.lazy` + fallback statis untuk perangkat rendah).

## 3. Standar Interaktivitas & Animasi

- Bungkus root aplikasi dengan `<MotionConfig reducedMotion="user">` agar otomatis menghormati preferensi `prefers-reduced-motion`.
- **Scroll Reveal**: Gunakan `whileInView` dengan `viewport={{ once: true, amount: 0.2 }}`.
- **Shared Layout Transition**: Gunakan `layoutId` untuk indikator tab navigasi aktif atau tombol filter kategori proyek.
- **Project Detail Modal**: Wajib mendukung penutupan dengan tombol `Escape`, klik backdrop, dan manajemen fokus keyboard.
- Hindari animasi properti layout berat (`width`, `height`, `top`, `left`); gunakan `transform` dan `opacity`.

## 4. Checklist Kualitas, Aksesibilitas & SEO

- **Mobile-first**: Uji tata letak pada lebar 375px, 768px, 1280px, dan 1440px (tanpa horizontal scroll).
- **Aksesibilitas**:
  - Elemen semantik (`header`, `nav`, `main`, `section`, `footer`).
  - Kontras warna teks minimal WCAG AA (4.5:1 untuk teks normal).
  - Semua tombol ikon memiliki `aria-label`.
  - Indikator `:focus-visible` yang jelas untuk navigasi keyboard.
- **SEO & Metadata**: Lengkapi `<title>`, `<meta name="description">`, dan Open Graph tags di `index.html`.
- **Performa**: Optimasi gambar (`loading="lazy"`, dimensi jelas, format WebP/AVIF jika tersedia).

## 5. Verifikasi Sebelum Selesai

Jalankan perintah berikut di terminal:

```powershell
npm run lint
npm run build
```

Pastikan keduanya selesai tanpa error. Setelah itu, jalankan `npm run dev` dan cek secara visual tampilan desktop + mobile, interaksi filter/modal, dan console browser bebas error.
