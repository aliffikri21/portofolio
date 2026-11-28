export type DesignCategory = 'Poster' | 'Apparel' | 'Branding' | 'UI/UX' | 'Lainnya';

export interface DesignItem {
  id: string;
  title: string;
  category: DesignCategory;
  /** Letakkan file gambar di `public/images/designs/` lalu isi path-nya, misal: '/images/designs/poster-acara.webp' */
  imageSrc: string;
  imageAlt: string;
  description?: string;
  year?: string;
  aspect?: 'portrait' | 'square' | 'landscape';
}

/**
 * Daftar karya desain grafis (poster, desain baju/apparel, branding, UI/UX, dll.).
 */
export const designs: DesignItem[] = [
  {
    id: 'jahim-1',
    title: 'Desain Jaket Himpunan (Jahim)',
    category: 'Apparel',
    imageSrc: '/images/designs/jahim-1.webp',
    imageAlt: 'Desain jaket himpunan (jahim) oleh Alif Fikri',
  },
  {
    id: 'poster-1',
    title: 'Desain Poster #1',
    category: 'Poster',
    imageSrc: '/images/designs/poster-1.webp',
    imageAlt: 'Desain poster pertama oleh Alif Fikri',
  },
  {
    id: 'poster-2',
    title: 'Desain Poster #2',
    category: 'Poster',
    imageSrc: '/images/designs/poster-2.webp',
    imageAlt: 'Desain poster kedua oleh Alif Fikri',
  },
  {
    id: 'logo-1',
    title: 'Desain Logo',
    category: 'Branding',
    imageSrc: '/images/designs/logo-1.webp',
    imageAlt: 'Desain logo oleh Alif Fikri',
  },
  {
    id: 'desainkemasan-1',
    title: 'Desain Kemasan',
    category: 'Branding',
    imageSrc: '/images/designs/desainkemasan-1.webp',
    imageAlt: 'Desain kemasan produk oleh Alif Fikri',
  },
  {
    id: 'uiux-1',
    title: 'Eksplorasi UI/UX',
    category: 'UI/UX',
    imageSrc: '/images/designs/uiux-1.webp',
    imageAlt: 'Desain antarmuka UI/UX oleh Alif Fikri',
  },
  {
    id: 'twibbon-1',
    title: 'Desain Twibbon',
    category: 'Lainnya',
    imageSrc: '/images/designs/twibbon-1.webp',
    imageAlt: 'Desain twibbon oleh Alif Fikri',
  },
];
