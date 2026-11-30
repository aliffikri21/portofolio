export interface ProjectItem {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  status?: 'Live' | 'WIP';
  role?: string;
  technologies: string[];
  liveUrl: string;
  repoUrl?: string;
  previewImage?: {
    /** Isi dengan path screenshot di `/public/images/projects/...` jika sudah tersedia. */
    src: string;
    alt: string;
  };
  accentColor: 'yellow' | 'blue' | 'mint' | 'coral' | 'purple';
}

export const projects: ProjectItem[] = [
  {
    id: 'ruangtemu',
    title: 'RUANGTEMU',
    eyebrow: 'Web & Virtual Photobooth',
    summary:
      'Website resmi untuk RUANGTEMU PHOTOBOOTH yang menghadirkan informasi layanan serta pengalaman virtual photobooth dan acara secara daring.',
    status: 'Live',
    technologies: ['Next.js', 'Supabase Storage', 'PostgreSQL'],
    liveUrl: 'https://ruangtemu.online',
    repoUrl: 'https://github.com/aliffikri21/ruangtemu-website',
    previewImage: {
      src: '/images/projects/ruangtemu.webp',
      alt: 'Tampilan website RUANGTEMU PHOTOBOOTH',
    },
    accentColor: 'yellow',
  },
  {
    id: 'himpunan-trm',
    title: 'Himpunan Teknologi Rekayasa Multimedia',
    eyebrow: 'Organisasi & Web Platform',
    summary:
      'Pengembangan platform web untuk Himpunan Teknologi Rekayasa Multimedia yang saat ini masih berada dalam tahap pengerjaan aktif.',
    status: 'WIP',
    technologies: ['React', 'Firebase'],
    liveUrl: 'https://teradesk.haykalalif21.workers.dev/',
    repoUrl: 'https://github.com/aliffikri21/teradesk-polidewa',
    previewImage: {
      src: '/images/projects/himpunan-trm.webp',
      alt: 'Pratinjau website Himpunan Teknologi Rekayasa Multimedia',
    },
    accentColor: 'mint',
  },
  {
    id: 'undangan-digital',
    title: 'Undangan Digital',
    eyebrow: 'Web Invitation',
    summary:
      'Website undangan pernikahan digital yang dirancang responsif untuk menampilkan informasi acara, detail lokasi, serta pengalaman berbagi undangan secara praktis melalui tautan web.',
    status: 'Live',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://aliffikri21.github.io/undangan-digital-adedea',
    repoUrl: 'https://github.com/aliffikri21/undangan-digital-adedea',
    previewImage: {
      src: '/images/projects/undangan-digital.webp',
      alt: 'Tampilan website Undangan Digital',
    },
    accentColor: 'coral',
  },
];
