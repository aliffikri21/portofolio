export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  platform: 'github' | 'linkedin' | 'instagram' | 'other';
}

export interface ExperienceItem {
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  education: {
    program: string;
    institution: string;
  };
  avatar: {
    /** Isi dengan path gambar di `/public/images/...` jika foto profil sudah tersedia. */
    src: string;
    alt: string;
  };
  hero: {
    eyebrow: string;
    greeting: string;
    headlinePrefix: string;
    headlineHighlightOne: string;
    headlineMiddle: string;
    headlineHighlightTwo: string;
    supportingCopy: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    skillsHeading: string;
    skills: SkillGroup[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    items: ExperienceItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    /**
     * Isi dengan alamat email asli Anda (misalnya: "nama@domain.com").
     * Tombol salin email dan tautan mailto hanya akan tampil jika nilai ini tidak kosong.
     */
    email: string;
    /**
     * Isi URL profil media sosial Anda. Tautan yang kosong akan disembunyikan otomatis.
     */
    socials: SocialLink[];
  };
  seo: {
    title: string;
    description: string;
    /** Isi URL kanonikal setelah domain final dikonfirmasi (misalnya: "https://domainanda.com"). */
    canonicalUrl: string;
    ogImage: string;
  };
}

export const profile: ProfileData = {
  name: 'Alif Fikri',
  monogram: 'AF',
  role: 'Multimedia / Web Developer',
  education: {
    program: 'D4 Teknologi Rekayasa Multimedia',
    institution: 'Politeknik Dewantara',
  },
  avatar: {
    src: '',
    alt: 'Foto profil Alif Fikri',
  },
  hero: {
    eyebrow: 'Portfolio Pribadi',
    greeting: 'Halo, saya Alif Fikri.',
    headlinePrefix: 'Merancang ',
    headlineHighlightOne: 'antarmuka web',
    headlineMiddle: ' & produk digital berbasis ',
    headlineHighlightTwo: 'multimedia',
    supportingCopy:
      'Mahasiswa D4 Teknologi Rekayasa Multimedia di Politeknik Dewantara. Saya senang mengubah ide sederhana menjadi pengalaman digital yang fungsional melalui desain dan pengembangan web.',
    primaryCta: 'Lihat karya',
    secondaryCta: 'Hubungi saya',
  },
  about: {
    eyebrow: 'Tentang',
    heading: 'Desain yang rapi, kode yang membumi.',
    paragraphs: [
      'Saya Alif Fikri, seorang Multimedia & Web Developer yang menempuh pendidikan D4 Teknologi Rekayasa Multimedia di Politeknik Dewantara.',
      'Ketertarikan saya berada di persimpangan antara pengembangan web, perancangan antarmuka, dan pengolahan multimedia—membangun produk digital praktis yang mudah dipahami dan nyaman digunakan.',
    ],
    skillsHeading: 'Tools & Technologies',
    skills: [
      {
        category: 'Web & Backend',
        items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'Next.js'],
      },
      {
        category: 'Styling & UI',
        items: ['Tailwind CSS', 'Bootstrap', 'Figma'],
      },
      {
        category: 'Database & Sistem',
        items: ['MySQL / MariaDB', 'Linux'],
      },
      {
        category: 'Pengalaman Proyek Multimedia',
        items: ['Python', 'OpenCV', 'MediaPipe'],
      },
    ],
  },
  experience: {
    eyebrow: 'Pengalaman Lapangan',
    heading: 'Dari alur acara langsung ke produk digital.',
    items: [
      {
        role: 'Freelance Photobooth Crew',
        organization: 'RUANGTEMU PHOTOBOOTH',
        summary:
          'Terlibat langsung dalam operasional acara photobooth—pengalaman lapangan yang ikut membentuk pemahaman saya tentang alur pengguna, keandalan perangkat, dan kebutuhan layanan interaktif.',
        highlights: [
          'Penyiapan dan pengecekan perangkat keras sebelum acara dimulai',
          'Komunikasi langsung dengan klien serta pengarahan pose bagi tamu',
          'Pengelolaan alur cetak foto dan pemeliharaan dasar peralatan',
        ],
      },
    ],
  },
  contact: {
    eyebrow: 'Kontak',
    heading: 'Mari berdiskusi atau berkolaborasi.',
    description:
      'Terbuka untuk diskusi proyek web, kolaborasi desain antarmuka, maupun pengembangan produk digital.',
    email: '',
    socials: [
      { label: 'GitHub', href: '', platform: 'github' },
      { label: 'LinkedIn', href: '', platform: 'linkedin' },
      { label: 'Instagram', href: '', platform: 'instagram' },
      { label: 'Tautan Lainnya', href: '', platform: 'other' },
    ],
  },
  seo: {
    title: 'Alif Fikri — Multimedia / Web Developer',
    description:
      'Portfolio pribadi Alif Fikri, Multimedia & Web Developer (D4 Teknologi Rekayasa Multimedia, Politeknik Dewantara). Menampilkan karya pilihan di bidang web dan multimedia.',
    canonicalUrl: '',
    ogImage: '/favicon.svg',
  },
};
