import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';
import { useLanguage } from '../../context/LanguageContext';
import type { CategoryKey } from '../../data/translations';
import KeshCharacter from './KeshCharacter';
import WashiTape from './WashiTape';
import Stamp from './Stamp';

type Props = {
  project: Project;
  /** decorative rotation in degrees, clamped to -6..5 */
  rotate?: number;
  /** vertical offset in px for the broken-grid layout */
  offset?: number;
  /** scale factor for size variation between cards */
  scale?: number;
  washiVariant?: 'mustard' | 'teal' | 'paper';
  /** slight horizontal margin variation so the cards don't share one left edge */
  inset?: number;
  /** Per-card internal variation so they don't read as the same component 3× */
  variant?: 'tall-photo' | 'stamp-top' | 'overlay-badge' | 'standard';
  className?: string;
};

const CATEGORY_KEY: Record<Project['category'], CategoryKey> = {
  branding: 'branding',
  web: 'web',
  uxui: 'uxui',
  illustration: 'illustration',
};

// Solid contrasting palette colors per category — each badge reads with real
// color presence, not a muted pastel.
const CATEGORY_COLOR: Record<Project['category'], string> = {
  branding: '#B5461B',
  web: '#2B6E6E',
  uxui: '#D4A017',
  illustration: '#3D2B22',
};

/**
 * ProjectCard — a single project shown as a loose notebook page.
 * Includes Kesh's handwritten annotation (pose "escribiendo-2") as a
 * mandatory part of the format, never an optional decoration.
 *
 * `variant` prop changes the internal layout so cards don't all look
 * identical inside: `tall-photo` uses a larger cover, `stamp-top` places the
 * category stamp above the photo, `overlay-badge` superimposes the stamp on
 * the image's top corner, `standard` keeps it in the body.
 *
 * Hover micro-interaction: the card lifts and its rotation partially
 * straightens (CSS vars, see .project-card in index.css).
 */
export default function ProjectCard({
  project,
  rotate = -2,
  offset = 0,
  scale = 1,
  washiVariant = 'mustard',
  inset = 0,
  variant = 'standard',
  className = '',
}: Props) {
  const { lang, t } = useLanguage();
  const clamped = Math.max(-6, Math.min(5, rotate));

  const categoryLabel = t.portfolio.categories[CATEGORY_KEY[project.category]];
  const categoryColor = CATEGORY_COLOR[project.category];

  const stamp = (
    <Stamp
      text={categoryLabel}
      rotate={rotate < 0 ? -3 : 3}
      color={categoryColor}
      filled
      className="px-2.5 py-1 text-xs"
    />
  );

  return (
    <article
      className={`project-card group relative flex flex-col overflow-hidden bg-paper shadow-paper ${className}`}
      style={{
        '--card-rotate': `${clamped}deg`,
        '--card-offset': `${offset}px`,
        '--card-scale': `${scale}`,
        marginLeft: inset,
        borderRadius: '6px 8px 5px 7px',
        border: '1px solid rgba(61, 43, 34, 0.14)',
        willChange: 'transform',
      } as React.CSSProperties}
    >
      <WashiTape variant={washiVariant} rotate={rotate < 0 ? -5 : 5} className="-top-3 left-4" />

      <a href={project.href} className="flex flex-1 flex-col">
        {variant === 'stamp-top' && (
          <div className="px-5 pt-5">{stamp}</div>
        )}

        {/* Cover — polaroid frame + illustrated clipping treatment.
            `tall-photo` gets a taller aspect ratio so it occupies visibly more
            of the card than the other variants. `overlay-badge` uses a wider
            16/10 ratio so the image proportion differs from the others. */}
        <div className="relative bg-white p-2 pb-0 shadow-soft">
          <div
            className={`relative overflow-hidden ${variant === 'tall-photo' ? 'aspect-[3/4]' : variant === 'overlay-badge' ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
          >
            <img
              src={project.cover}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ filter: 'sepia(0.35) contrast(1.12) saturate(0.7) brightness(0.98)' }}
            />
            {/* Overlay badge — category stamp superimposed on the image's top-left
                corner, distinct from the other two cards where it sits below. */}
            {variant === 'overlay-badge' && (
              <div className="absolute left-3 top-3 z-10">{stamp}</div>
            )}
          </div>
        </div>

        {/* Body — left-aligned, never centered */}
        <div className="flex flex-1 flex-col p-5 text-left">
          {variant === 'standard' && <div className="mb-3 self-start">{stamp}</div>}

          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-kalam text-2xl font-bold leading-tight text-ink">{project.title}</h3>
            <span className="shrink-0 font-work text-xs text-ink/50">{project.year}</span>
          </div>
          <p className="mt-1 font-work text-sm text-ink/60">{project.client}</p>

          {/* Kesh annotation — mandatory, handwritten */}
          <div className="mt-4 flex items-start gap-3 rotate-[1deg] bg-mustard/20 p-3">
            <KeshCharacter pose="escribiendo-2" size={42} className="shrink-0" />
            <p className="font-kalam text-sm leading-snug text-ink/85">
              {project.keshNote[lang]}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-1 font-work text-sm font-semibold text-terracota transition-transform duration-200 group-hover:gap-2">
            {t.home.preview.viewProject}
            <ArrowUpRight size={16} />
          </div>
        </div>
      </a>
    </article>
  );
}
