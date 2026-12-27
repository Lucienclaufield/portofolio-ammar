export const PROFILE = {
  name: 'Muhammad Ammar Umara Nurhidayat',
  shortName: 'Ammar',
  role: 'Mahasiswa Sistem Informasi · IT Operational & Administrasi',
  location: 'Jl. Warakas 5, Tanjung Priok, Jakarta Utara',
  cityShort: 'Jakarta, ID',
  email: 'ammarumaraa251007@gmail.com',
  phone: '+6289654401230',
  whatsappUrl: 'https://wa.me/6289654401230',
  photoUrl: '', // Isi path/URL foto nanti jika sudah siap
  summary:
    'Mahasiswa Fakultas Ilmu Komputer jurusan Sistem Informasi di Universitas Jayabaya serta lulusan SMK Negeri 23 Jakarta jurusan Manajemen Perkantoran (2026). Memiliki pengalaman magang dua periode di bidang IT Operational (PT Maybank Indonesia Finance), terbiasa dalam administrasi perkantoran, pengelolaan dokumen, Microsoft Office, serta kerja sama tim yang teliti dan disiplin.',
}

export const STATS = [
  { label: 'Periode Magang IT', value: '2x' },
  { label: 'Nilai Rata-Rata SMK', value: '85,70' },
  { label: 'Status', value: 'Aktif Kuliah' },
]

export const EDUCATION = [
  {
    id: 'jayabaya',
    school: 'Universitas Jayabaya',
    program: 'Fakultas Ilmu Komputer — Jurusan Sistem Informasi',
    location: 'Jakarta, Indonesia',
    period: 'Sedang Ditempuh',
    status: 'active',
    highlights: [
      'Menempuh pendidikan tinggi di bidang Ilmu Komputer & Sistem Informasi.',
      'Mengembangkan fondasi teknis perangkat lunak, sistem informasi, dan teknologi digital.',
    ],
  },
  {
    id: 'smkn23',
    school: 'SMK Negeri 23 Jakarta',
    program: 'Jurusan Manajemen Perkantoran',
    location: 'Jakarta, Indonesia',
    period: '2024 – 2026',
    status: 'done',
    gpa: '85,70',
    highlights: [
      'Mengelola dokumen dan arsip secara sistematis.',
      'Mengatur agenda dan jadwal kerja pimpinan.',
      'Menyusun laporan kas kecil secara teliti.',
      'Menangani keluhan pelanggan.',
    ],
  },
]

export const EXPERIENCES = [
  {
    id: 'maybank-2',
    category: 'Magang IT',
    role: 'Intern — Departemen Information & Communication Technology Operational',
    org: 'PT Maybank Indonesia Finance',
    location: 'Jakarta, Indonesia',
    period: 'Jul 2025 – Sep 2025',
    tasks: [
      'Instalasi & konfigurasi Windows',
      'Troubleshooting perangkat komputer & jaringan',
      'Cloning data & migrasi HDD ke SSD',
      'Crimping kabel LAN (T568A/B)',
      'Menangani panggilan telepon & pelayanan administratif',
      'Fotokopi, scanning, printing dokumen',
      'Arsipasi digital & fisik',
      'Monitoring penggunaan server',
      'Koordinasi dengan vendor teknis',
    ],
  },
  {
    id: 'maybank-1',
    category: 'Magang IT',
    role: 'Intern — Departemen Information & Communication Technology Operational',
    org: 'PT Maybank Indonesia Finance',
    location: 'Jakarta, Indonesia',
    period: 'Jan 2025 – Mar 2025',
    tasks: [
      'Instalasi & konfigurasi Windows',
      'Troubleshooting perangkat komputer & jaringan',
      'Cloning data & migrasi HDD ke SSD',
      'Crimping kabel LAN (T568A/B)',
      'Fotokopi, scanning, printing dokumen',
      'Arsipasi digital & fisik',
      'Monitoring penggunaan server',
      'Koordinasi dengan vendor teknis',
    ],
  },
  {
    id: 'duta-lingkungan',
    category: 'Organisasi',
    role: 'Anggota Keamanan',
    org: 'Duta Lingkungan SMK Negeri 23',
    location: 'Jakarta, Indonesia',
    period: '2024 – 2025',
    tasks: [
      'Menjaga keamanan dan ketertiban selama kegiatan berlangsung.',
      'Mengawasi area acara serta memastikan peserta mengikuti aturan kegiatan.',
      'Membantu pengaturan alur peserta dan tamu undangan.',
      'Berkoordinasi dengan panitia dalam menjaga kelancaran dan keamanan acara.',
    ],
  },
]

export const SKILL_GROUPS = [
  {
    id: 'it',
    title: 'IT Operational',
    accent: 'cyan',
    items: [
      'Instalasi & Konfigurasi Windows',
      'Troubleshooting PC & Jaringan',
      'Cloning & Migrasi HDD ke SSD',
      'Crimping Kabel LAN (T568A/B)',
      'Monitoring Penggunaan Server',
      'Koordinasi Vendor Teknis',
    ],
  },
  {
    id: 'office',
    title: 'Administrasi & Office',
    accent: 'amber',
    items: [
      'Microsoft Office',
      'Google Sheets / Excel',
      'Arsipasi Digital & Fisik',
      'Pengelolaan Dokumen',
      'Laporan Kas Kecil',
      'Pelayanan Administratif',
    ],
  },
  {
    id: 'lang',
    title: 'Bahasa',
    accent: 'pink',
    items: ['Bahasa Indonesia (Native)'],
  },
]

export const CERTIFICATIONS = [
  {
    id: 'cert-maybank',
    title: 'Departemen Information & Communication Technology Operational',
    issuer: 'PT Maybank Indonesia Finance',
  },
]
