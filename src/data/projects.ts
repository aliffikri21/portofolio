export interface ProjectItem {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  status?: 'Live' | 'WIP';
  role?: string;
  technologies: string[];
  liveUrl: string;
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
    technologies: [],
    liveUrl: 'https://teradesk.haykalalif21.workers.dev/',
    previewImage: {
      src: '/images/projects/himpunan-trm.webp',
      alt: 'Pratinjau website Himpunan Teknologi Rekayasa Multimedia',
    },
    accentColor: 'mint',
  },
];
