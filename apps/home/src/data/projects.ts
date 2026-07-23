import type { Lang } from './translations';

export type ProjectCategory = 'branding' | 'web' | 'uxui' | 'illustration';

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year: number;
  client: string;
  cover: string; // real screenshot of the case study, see /public/covers
  href: string; // route to the standalone case-study build (/casos/<slug>/)
  keshNote: Record<Lang, string>;
};

/**
 * Featured projects shown on the Home preview and the Portfolio page.
 * These are the 3 real case studies (Atelier Nómada, Pan & Tinta, Pixel
 * Forge), each a standalone build served under /casos/<slug>/.
 */
export const projects: Project[] = [
  {
    id: 'p1',
    slug: 'atelier-nomada',
    title: 'Atelier Nómada',
    category: 'uxui',
    year: 2025,
    client: 'Atelier Nómada',
    cover: '/covers/atelier-nomada.jpg',
    href: '/casos/atelier-nomada/',
    keshNote: {
      es: 'Diseñando una tienda que parece un diario de viaje.',
      en: 'Designing a store that feels like a travel journal.',
    },
  },
  {
    id: 'p2',
    slug: 'pan-tinta',
    title: 'Pan & Tinta',
    category: 'branding',
    year: 2025,
    client: 'Pan & Tinta',
    cover: '/covers/pan-tinta.jpg',
    href: '/casos/pan-tinta/',
    keshNote: {
      es: 'Una cafetería donde incluso el menú huele a café.',
      en: 'A café where even the menu smells like coffee.',
    },
  },
  {
    id: 'p3',
    slug: 'pixel-forge',
    title: 'Pixel Forge',
    category: 'web',
    year: 2025,
    client: 'Pixel Forge',
    cover: '/covers/pixel-forge.jpg',
    href: '/casos/pixel-forge/',
    keshNote: {
      es: 'El cuaderno donde empiezan los videojuegos.',
      en: 'The notebook where video games begin.',
    },
  },
];

