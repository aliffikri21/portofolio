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
  employmentType?: string;
  location?: string;
  period?: string;
  accentColor?: 'yellow' | 'blue' | 'mint' | 'coral' | 'purple';
  summary?: string;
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
  educationHistory: {
    program: string;
    institution: string;
  }[];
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

const getAge = (birthYear: number, birthMonth: number, birthDay: number): number => {
  const today = new Date();
  let age = today.getFullYear() - birthYear;
  const monthDiff = today.getMonth() + 1 - birthMonth;
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDay)) {
    age -= 1;
  }
  return age;
};

const currentAge = getAge(2004, 1, 21);

export const profile: ProfileData = {
  name: 'Alif Fikri',
  monogram: 'AF',
  role: 'Multimedia / Web Developer',
  education: {
    program: 'D4 Teknologi Rekayasa Multimedia',
    institution: 'Politeknik Dewantara',
  },
  educationHistory: [
    {
      program: 'D4 Teknologi Rekayasa Multimedia',
      institution: 'Politeknik Dewantara',
    },
    {
      program: 'Teknik Komputer dan Jaringan',
      institution: 'SMK Negeri 1 Palopo',
    },
  ],
  avatar: {
    src: '/images/alip-profile.webp',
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
      `Saya Alif Fikri, anak sulung dari tiga bersaudara dengan dua adik perempuan, lahir di Kota Palopo, Sulawesi Selatan pada 21 Januari 2004 (${currentAge} tahun). Saat ini saya menempuh pendidikan D4 Teknologi Rekayasa Multimedia di Politeknik Dewantara dan berkarya di bidang pengembangan web serta multimedia.`,
      'Ketertarikan saya pada dunia komputer sudah tumbuh sejak duduk di bangku TK di usia 5 tahun. Saya tipe orang yang selalu penasaran dengan hal-hal yang terlintas di kepala. Sejak kecil saya terbiasa mengotak-atik pengaturan laptop, lalu tertantang mencari sendiri solusinya setiap kali menemukan masalah.',
      'Rasa ingin tahu itu yang akhirnya membawa saya ke persimpangan antara pengembangan web, desain antarmuka, dan pengolahan multimedia untuk membangun produk digital praktis yang rapi, mudah dipahami, dan nyaman digunakan.',
    ],
    skillsHeading: 'Tools & Technologies',
    skills: [
      {
        category: 'Web & Backend',
        items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'Next.js', 'Visual Studio Code'],
      },
      {
        category: 'Styling & UI',
        items: ['Tailwind CSS', 'Bootstrap', 'Figma', 'Adobe Photoshop'],
      },
      {
        category: 'Database & Sistem',
        items: ['MySQL / MariaDB', 'Linux', 'Cisco Packet Tracer'],
      },
      {
        category: 'Pengalaman Proyek Multimedia',
        items: ['Python', 'OpenCV', 'MediaPipe', 'CapCut'],
      },
    ],
  },
  experience: {
    eyebrow: 'Pengalaman Kerja & Organisasi',
    heading: 'Perjalanan kerja, magang, dan organisasi.',
    items: [
      {
        role: 'Branch Asset & General Services',
        organization: 'PT. Sumber Alfaria Trijaya, Tbk.',
        employmentType: 'Internship',
        location: 'Palopo',
        period: '15 Des 2025 – 16 Mar 2026',
        accentColor: 'blue',
        highlights: [
          'Mengelola dan mengawasi seluruh aset cabang (bangunan, kendaraan operasional, peralatan kantor, dan inventaris) agar tercatat dan terkontrol.',
          'Melakukan pendataan, monitoring, serta rekonsiliasi aset berkala antara data fisik dan sistem administrasi perusahaan.',
          'Mengkoordinasikan pengadaan, distribusi, mutasi, penghapusan aset, perawatan fasilitas cabang, serta koordinasi dengan vendor eksternal.',
        ],
      },
      {
        role: 'Crew Photobooth',
        organization: 'RUANGTEMU Photobooth',
        employmentType: 'Freelance',
        location: 'Palopo',
        period: 'Des 2023 – Sekarang',
        accentColor: 'purple',
        highlights: [
          'Menyiapkan, mengatur, dan mengoperasikan perangkat photobooth (kamera, pencahayaan, printer, dan properti) selama acara pernikahan, ulang tahun, seminar, dan acara perusahaan.',
          'Berinteraksi dengan tamu untuk memberikan arahan pose dan pengalaman sesi foto yang menyenangkan.',
          'Memantau kualitas hasil foto serta cetakan dan melakukan troubleshooting teknis di lapangan bila diperlukan.',
        ],
      },
      {
        role: 'Ketua Umum',
        organization: 'Himpunan Mahasiswa Multimedia - Politeknik Dewantara',
        employmentType: 'Organisasi',
        location: 'Palopo',
        period: '2023 – 2024',
        accentColor: 'yellow',
        highlights: [
          'Berhasil melaksanakan kegiatan rekrutmen pengurus outdoor yang sebelumnya sulit dilaksanakan di ranah kampus.',
          'Memimpin tim yang berhasil mengelola 5+ acara tahunan dalam 1 tahun kepengurusan.',
          'Menjadi penengah dalam suatu masalah anggota per anggota dalam satu himpunan.',
        ],
      },
      {
        role: 'Photographer',
        organization: 'FIXCOLOUR Studio',
        employmentType: 'Full Time',
        location: 'Palopo',
        period: 'Okt 2022 – Jan 2024',
        accentColor: 'coral',
        highlights: [
          'Membuat dan mengelola arsip digital untuk penyimpanan dan distribusi foto secara efisien.',
          'Berinteraksi dengan klien untuk memahami kebutuhan dan memberikan hasil yang memuaskan.',
        ],
      },
      {
        role: 'IT Support Internship',
        organization: 'Gammara Hotel Makassar',
        employmentType: 'Internship',
        location: 'Makassar',
        period: 'Okt 2021 – Jan 2022',
        accentColor: 'mint',
        highlights: [
          'Teknisi instalasi kabel Fiber Optic (FO) serta instalasi Local Area Network (LAN) di beberapa area hotel.',
          'Instalasi CCTV Dahua, konfigurasi IP CCTV, serta maintenance rutin Access Point indoor maupun outdoor.',
          'Perbaikan PC staff hotel secara remote, merakit komputer untuk HOD Designer Graphic, serta tim dokumentasi malam tahun baru 2022.',
        ],
      },
    ],
  },
  contact: {
    eyebrow: 'Kontak',
    heading: 'Mari berdiskusi atau berkolaborasi.',
    description:
      'Terbuka untuk diskusi proyek web, kolaborasi desain antarmuka, maupun pengembangan produk digital.',
    email: 'haykalalif21@gmail.com',
    socials: [
      { label: 'WhatsApp', href: 'https://wa.me/6285243306388', platform: 'other' },
      { label: 'Instagram', href: 'https://www.instagram.com/aliffikriii_/', platform: 'instagram' },
      { label: 'Behance', href: 'https://www.behance.net/aliffikri5', platform: 'other' },
      { label: 'GitHub', href: 'https://github.com/aliffikri21', platform: 'github' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alif-fikri-a13220319/', platform: 'linkedin' },
    ],
  },
  seo: {
    title: 'Portofolio - Alif Fikri',
    description:
      'Portfolio pribadi Alif Fikri, Multimedia & Web Developer (D4 Teknologi Rekayasa Multimedia, Politeknik Dewantara). Menampilkan karya pilihan di bidang web dan multimedia.',
    canonicalUrl: 'https://porto-alip.pages.dev',
    ogImage: '/og-image.png',
  },
};
