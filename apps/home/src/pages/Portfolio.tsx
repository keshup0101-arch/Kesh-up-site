import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import NotebookSection from '../components/ui/NotebookSection';
import WashiTape from '../components/ui/WashiTape';

function Reveal({ children }: { children: React.ReactNode }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
}

/** Metal paperclip — hand-drawn SVG, sits at the top of a sheet. */
function Paperclip({ className = '', rotate = 4 }: { className?: string; rotate?: number }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      width="34"
      height="46"
      viewBox="0 0 34 46"
      fill="none"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <path
        d="M10 8 C 10 4, 16 4, 16 8 L16 34 C 16 38, 10 38, 10 34 L10 14 C 10 10, 22 10, 22 14 L22 38 C 22 42, 16 42, 16 38"
        stroke="#9A8E82"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M10 8 C 10 4, 16 4, 16 8 L16 34 C 16 38, 10 38, 10 34"
        stroke="#C9BFB3"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
    </svg>
  );
}

type StudyCardProps = {
  caseNumber: string;
  title: string;
  tagline: string;
  href: string;
  rotate: number;
  width: string;
  support: 'sheet' | 'folder' | 'clipped';
  washiVariant?: 'mustard' | 'teal';
  washiPosition?: string;
  stampColor: string;
  cover: string;
  className?: string;
};

function StudyCard({
  caseNumber,
  title,
  tagline,
  href,
  rotate,
  width,
  support,
  washiVariant,
  washiPosition = '-top-3 left-10',
  stampColor,
  cover,
  className = '',
}: StudyCardProps) {
  return (
    <div
      className={`project-card relative ${width} ${className}`}
      style={
        {
          '--card-rotate': `${rotate}deg`,
          '--card-offset': '0px',
          '--card-scale': '1',
          transform: `rotate(${rotate}deg)`,
        } as React.CSSProperties
      }
    >
      {washiVariant && (
        <WashiTape variant={washiVariant} rotate={rotate > 0 ? -4 : 3} className={washiPosition} width={96} />
      )}

      {support === 'clipped' && <Paperclip className="-top-5 right-6" rotate={5} />}

      <div
        className="relative bg-paper px-7 py-8"
        style={{
          borderRadius: support === 'folder' ? '4px 4px 8px 8px' : '6px 9px 7px 10px',
          border: '1px solid rgba(61,43,34,0.14)',
          boxShadow: '4px 6px 12px rgba(61, 43, 34, 0.25)',
          borderTop: support === 'folder' ? `6px solid ${stampColor}` : undefined,
        }}
      >
        {/* Preview image — polaroid-style frame, kept small and tucked in so
            the "papel de cuaderno" feel stays the focus of the card. */}
        <div
          className="mb-5 -rotate-1 bg-white p-1.5 shadow-soft"
          style={{ border: '1px solid rgba(61,43,34,0.12)' }}
        >
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={cover}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover"
              style={{ filter: 'sepia(0.3) contrast(1.1) saturate(0.75) brightness(0.98)' }}
            />
          </div>
        </div>

        {/* Case-number label — small stamp/etiqueta */}
        <div className="mb-5 flex items-center gap-3">
          <span
            className="font-kalam text-[11px] font-normal uppercase tracking-[0.2em]"
            style={{ color: stampColor }}
          >
            {caseNumber}
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1"
            style={{ background: `${stampColor}40` }}
          />
        </div>

        <h3 className="font-kalam text-3xl font-bold leading-tight text-ink">{title}</h3>

        <p className="mt-4 font-work text-[15px] italic leading-relaxed text-ink/75">
          {tagline}
        </p>

        {/* Ver caso de estudio — links to the standalone case-study build */}
        <a
          href={href}
          className="group mt-8 inline-flex items-center gap-2 font-work text-sm font-semibold text-terracota transition-colors hover:text-ink"
        >
          <span>Ver caso de estudio</span>
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </a>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const { lang } = useLanguage();

  useEffect(() => {
    document.body.classList.add('page-portfolio');
    return () => document.body.classList.remove('page-portfolio');
  }, []);

  const intro =
    lang === 'en'
      ? {
          eyebrow: 'Portfolio',
          title: 'Case studies from the notebook',
          body:
            'The following projects are conceptual studies created by Kesh to explore ideas, solve real design problems, and show how we think before writing a single line of code. Each one represents the kind of experience we want to build for future clients.',
        }
      : {
          eyebrow: 'Portfolio',
          title: 'Casos de estudio del cuaderno',
          body:
            'Los siguientes proyectos son estudios conceptuales creados por Kesh para explorar ideas, resolver problemas reales de diseño y demostrar cómo pensamos antes de escribir una sola línea de código. Cada uno representa el tipo de experiencia que queremos construir para futuros clientes.',
        };

  const studies = [
    {
      caseNumber: 'Caso de Estudio 01',
      title: 'Atelier Nómada',
      tagline: 'Diseñando una tienda que parece un diario de viaje.',
      href: '/casos/atelier-nomada/',
      rotate: -3,
      width: 'w-[420px]',
      support: 'sheet' as const,
      washiVariant: 'mustard' as const,
      washiPosition: '-top-3 left-14',
      stampColor: '#B5461B',
      cover: '/covers/atelier-nomada.jpg',
    },
    {
      caseNumber: 'Caso de Estudio 02',
      title: 'Pan & Tinta',
      tagline: 'Una cafetería donde incluso el menú huele a café.',
      href: '/casos/pan-tinta/',
      rotate: 2,
      width: 'w-[360px]',
      support: 'clipped' as const,
      stampColor: '#D4A017',
      className: 'mt-16',
      cover: '/covers/pan-tinta.jpg',
    },
    {
      caseNumber: 'Caso de Estudio 03',
      title: 'Pixel Forge',
      tagline: 'El cuaderno donde empiezan los videojuegos.',
      href: '/casos/pixel-forge/',
      rotate: 3,
      width: 'w-[400px]',
      support: 'folder' as const,
      washiVariant: 'teal' as const,
      washiPosition: '-top-3 left-20',
      stampColor: '#2B6E6E',
      className: 'mt-8',
      cover: '/covers/pixel-forge.jpg',
    },
  ];

  return (
    <>
      <NotebookSection tone="cream" id="portfolio" className="!py-24">
        <Reveal>
          <div className="mb-20 text-center">
            <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-teal">
              {intro.eyebrow}
            </span>
            <h1 className="mx-auto mt-4 max-w-2xl font-kalam text-4xl font-bold leading-tight text-ink">
              {intro.title}
            </h1>
            <p className="mx-auto mt-6 max-w-xl font-work text-base leading-relaxed text-ink/75">
              {intro.body}
            </p>
          </div>
        </Reveal>

        {/* Depth layer behind the cards — slightly darker than base paper,
            blurred edges so it reads as a soft surface, not a hard block. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-5%] top-48 bottom-32 hidden md:block"
          style={{
            background: '#EBDFCE',
            filter: 'blur(40px)',
            borderRadius: '40px',
            zIndex: 0,
          }}
        />

        {/* Desktop: asymmetric worktable layout */}
        <div className="relative hidden md:block" style={{ zIndex: 1 }}>
          <div className="flex flex-wrap items-start gap-12">
            {studies.map((s, i) => (
              <Reveal key={s.caseNumber}>
                <StudyCard
                  caseNumber={s.caseNumber}
                  title={s.title}
                  tagline={s.tagline}
                  href={s.href}
                  rotate={s.rotate}
                  width={s.width}
                  support={s.support}
                  washiVariant={s.washiVariant}
                  washiPosition={s.washiPosition}
                  stampColor={s.stampColor}
                  cover={s.cover}
                  className={i === 1 ? 'mt-16' : i === 2 ? 'mt-8' : ''}
                />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile: stacked cards */}
        <div className="grid gap-16 md:hidden">
          {studies.map((s, i) => (
            <Reveal key={s.caseNumber} >
              <div style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}>
              <StudyCard
                caseNumber={s.caseNumber}
                title={s.title}
                tagline={s.tagline}
                href={s.href}
                rotate={s.rotate}
                width="w-full max-w-sm"
                support={s.support}
                washiVariant={s.washiVariant}
                washiPosition={s.washiPosition}
                stampColor={s.stampColor}
                cover={s.cover}
              />
              </div>
            </Reveal>
          ))}
        </div>
      </NotebookSection>
    </>
  );
}
