import { useLanguage } from '../context/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import { useEffect } from 'react';
import Hero from '../components/ui/Hero';
import NotebookSection from '../components/ui/NotebookSection';
import CTAButton from '../components/ui/CTAButton';
import WashiTape from '../components/ui/WashiTape';
import Stamp from '../components/ui/Stamp';
import KeshCharacter from '../components/ui/KeshCharacter';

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

/** Small color swatch circles — for the Branding chapter. */
function ColorSwatches() {
  const colors = ['#B5461B', '#D4A017', '#2B6E6E', '#3D2B22', '#F5EDE1'];
  return (
    <div className="mt-5 flex items-center gap-2.5">
      {colors.map((c) => (
        <span
          key={c}
          className="h-6 w-6 rounded-full border border-ink/20"
          style={{ background: c }}
          aria-hidden="true"
        />
      ))}
      <span className="ml-2 font-kalam text-xs italic text-ink/50">muestra de paleta</span>
    </div>
  );
}

type ChapterProps = {
  index: number;
  title: string;
  lines: { start: string; do: string; aim: string; details: string };
  price: string;
  rotate: number;
  width: string;
  support: 'sheet' | 'folder' | 'clipped';
  washiVariant?: 'mustard' | 'teal';
  washiPosition?: string;
  showStamp?: boolean;
  showSwatches?: boolean;
  className?: string;
};

function Chapter({
  index,
  title,
  lines,
  price,
  rotate,
  width,
  support,
  washiVariant,
  washiPosition = '-top-3 left-10',
  showStamp = false,
  showSwatches = false,
  className = '',
}: ChapterProps) {
  return (
    <div
      className={`relative ${width} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* Washi tape */}
      {washiVariant && (
        <WashiTape variant={washiVariant} rotate={rotate > 0 ? -4 : 3} className={washiPosition} width={96} />
      )}

      {/* Paperclip */}
      {support === 'clipped' && <Paperclip className="-top-5 right-6" rotate={5} />}

      {/* The sheet itself */}
      <div
        className="relative bg-paper px-7 py-8"
        style={{
          borderRadius: support === 'folder' ? '4px 4px 8px 8px' : '6px 9px 7px 10px',
          border: '1px solid rgba(61,43,34,0.14)',
          boxShadow: '4px 6px 12px rgba(61, 43, 34, 0.25)',
          borderTop: support === 'folder' ? '6px solid #B5461B' : undefined,
        }}
      >
        {/* Chapter number + title */}
        <div className="mb-5 flex items-baseline gap-3">
          <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-terracota">
            {String(index).padStart(2, '0')}
          </span>
          <h3 className="font-kalam text-2xl font-bold leading-tight text-ink">{title}</h3>
        </div>

        {/* Narrative copy — 4 lines */}
        <div className="space-y-3 font-work text-[15px] leading-relaxed text-ink/80">
          <p><span className="font-kalam text-terracota">Así suele empezar</span> — {lines.start}</p>
          <p><span className="font-kalam text-terracota">Esto es lo que hago</span> — {lines.do}</p>
          <p><span className="font-kalam text-terracota">Lo que intento conseguir</span> — {lines.aim}</p>
          <p><span className="font-kalam text-terracota">Detalles que nadie nota</span> — {lines.details}</p>
        </div>

        {/* Color swatches for Branding */}
        {showSwatches && <ColorSwatches />}

        {/* Price — small, discrete, left-aligned */}
        <p className="mt-6 font-work text-xs text-ink/45">{price}</p>

        {/* Approval stamp */}
        {showStamp && (
          <div className="absolute -bottom-5 -right-4">
            <Stamp text="Idea aprobada" rotate={-6} color="#2B6E6E" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Services() {
  const { t } = useLanguage();
  const s = t.services;

  useEffect(() => {
    document.body.classList.add('page-services');
    return () => document.body.classList.remove('page-services');
  }, []);

  return (
    <>
      {/* ===== HERO (mantenido del original) ===== */}
      <section className="relative overflow-hidden notebook-lines">
        <Hero
          eyebrow={s.eyebrow}
          title={s.title}
          subtitle={s.subtitle}
          ctaPrimary={{ label: s.heroCta, to: '#capitulos' }}
          ctaSecondary={{ label: s.heroCtaSecondary, to: '/contacto' }}
          keshPose="con-laptop"
          keshSpeech={s.keshSpeech}
        />
      </section>

      {/* ===== 4 CAPÍTULOS — mesa de trabajo asimétrica ===== */}
      <NotebookSection tone="cream" id="capitulos" className="!py-24">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-teal">
              {s.chaptersEyebrow}
            </span>
            <p className="mx-auto mt-4 max-w-xl font-kalam text-lg leading-relaxed text-ink/70">
              {s.chaptersIntro}
            </p>
          </div>
        </Reveal>

        {/* Depth layer behind the chapters — slightly darker than base paper,
            blurred edges so it reads as a soft surface, not a hard block. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-5%] top-24 bottom-32 hidden md:block"
          style={{
            background: '#EBDFCE',
            filter: 'blur(40px)',
            borderRadius: '40px',
            zIndex: 0,
          }}
        />

        {/* Desktop: asymmetric worktable layout */}
        <div className="relative hidden md:block" style={{ zIndex: 1 }}>
          {/* Row 1 — Landing (left, large) + Tiendas (right, smaller, dropped) */}
          <div className="flex flex-wrap items-start gap-12">
            <Reveal>
              <Chapter
                index={1}
                title={s.items.landing.title}
                lines={s.items.landing}
                price={s.items.landing.price}
                rotate={-3}
                width="w-[420px]"
                support="sheet"
                washiVariant="mustard"
                washiPosition="-top-3 left-14"
              />
            </Reveal>

            {/* Kesh señalando — between chapters, pointing at the next one */}
            <Reveal>
              <div className="relative flex w-[240px] shrink-0 items-start justify-center pt-4">
                <KeshCharacter pose="señalando" size={240} fixed className="animate-float" />
              </div>
            </Reveal>

            <Reveal>
              <Chapter
                index={3}
                title={s.items.stores.title}
                lines={s.items.stores}
                price={s.items.stores.price}
                rotate={2}
                width="w-[360px]"
                support="clipped"
                className="mt-16"
              />
            </Reveal>
          </div>

          {/* Row 2 — Sitios (left, offset) + Branding (right, folder with swatches + stamp) */}
          <div className="mt-20 flex flex-wrap items-start gap-16">
            <Reveal>
              <Chapter
                index={2}
                title={s.items.websites.title}
                lines={s.items.websites}
                price={s.items.websites.price}
                rotate={4}
                width="w-[380px]"
                support="sheet"
                washiVariant="teal"
                washiPosition="-top-3 right-12"
                className="ml-12"
              />
            </Reveal>

            <Reveal>
              <Chapter
                index={4}
                title={s.items.branding.title}
                lines={s.items.branding}
                price={s.items.branding.price}
                rotate={3}
                width="w-[400px]"
                support="folder"
                washiVariant="mustard"
                washiPosition="-top-3 left-20"
                showSwatches
                showStamp
                className="mt-8"
              />
            </Reveal>
          </div>
        </div>

        {/* Mobile: stacked chapters */}
        <div className="grid gap-16 md:hidden">
          {[
            { idx: 1, key: 'landing' as const, rotate: -2, support: 'sheet' as const, washi: 'mustard' as const, swatches: false, stamp: false },
            { idx: 2, key: 'websites' as const, rotate: 2, support: 'sheet' as const, washi: 'teal' as const, swatches: false, stamp: false },
            { idx: 3, key: 'stores' as const, rotate: -2, support: 'clipped' as const, washi: undefined, swatches: false, stamp: false },
            { idx: 4, key: 'branding' as const, rotate: 2, support: 'folder' as const, washi: 'mustard' as const, swatches: true, stamp: true },
          ].map((c, i) => (
            <Reveal key={c.idx} >
              <div style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}>
              <Chapter
                index={c.idx}
                title={s.items[c.key].title}
                lines={s.items[c.key]}
                price={s.items[c.key].price}
                rotate={c.rotate}
                width="w-full max-w-sm"
                support={c.support}
                washiVariant={c.washi}
                showSwatches={c.swatches}
                showStamp={c.stamp}
              />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Single CTA — one button for the whole page */}
        <Reveal>
          <div className="mt-20 flex justify-center">
            <CTAButton to="/contacto" variant="primary">
              {s.mainCta}
            </CTAButton>
          </div>
        </Reveal>
      </NotebookSection>
    </>
  );
}
