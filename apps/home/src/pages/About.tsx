import { useLanguage } from '../context/LanguageContext';
import { useReveal } from '../hooks/useReveal';
import { useEffect } from 'react';
import NotebookSection from '../components/ui/NotebookSection';
import SectionTitle from '../components/ui/SectionTitle';
import CTAButton from '../components/ui/CTAButton';
import StickyNote from '../components/ui/StickyNote';
import WashiTape from '../components/ui/WashiTape';
import KeshCharacter from '../components/ui/KeshCharacter';
import KeshHead from '../components/ui/KeshHead';
import { Book, Coffee, Monitor, Volume2 } from 'lucide-react';

/** A scroll-revealed wrapper: fade-in + slight translateY on enter. */
function Reveal({ children }: { children: React.ReactNode }) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
}

/** Perforated page-tear divider between sections. */
function Divider() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="perforation" />
    </div>
  );
}

const CARD_ROTATIONS = [-4, 3, -2, 4];
const CARD_TAPE_VARIANTS: Array<'mustard' | 'teal'> = ['mustard', 'teal', 'teal', 'mustard'];
const CARD_TAPE_ROTATIONS = [-5, 4, -3, 5];
const CARD_TAPE_OFFSETS = ['left-12', 'right-12', 'left-16', 'right-10'];
const CARD_ALIGN: Array<'left' | 'center'> = ['center', 'left', 'left', 'center'];

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  useEffect(() => {
    document.body.classList.add('page-about');
    return () => document.body.classList.remove('page-about');
  }, []);

  return (
    <>
      {/* ===== Section 1 — Apertura ===== */}
      <NotebookSection tone="cream" className="!pt-28 !pb-28" >
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-center md:gap-12" style={{ minHeight: '500px' }}>
          {/* Text block — 55% width on desktop */}
          <Reveal>
            <div className="relative w-full md:w-[55%]">
              <SectionTitle eyebrow={a.eyebrow} title={a.title} align="left" />
              {/* Coffee stain doodle near the title */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-6 hidden text-terracota/30 md:block"
                width="64"
                height="64"
                viewBox="0 0 64 64"
                fill="none"
              >
                <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="3" opacity="0.7" />
                <circle cx="32" cy="32" r="17" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
                <circle cx="48" cy="20" r="2.5" fill="currentColor" opacity="0.5" />
                <circle cx="18" cy="44" r="1.5" fill="currentColor" opacity="0.4" />
              </svg>
              <p className="mt-6 max-w-xl font-kalam text-xl leading-snug text-ink/75">
                {a.subtitle}
              </p>
            </div>
          </Reveal>

          {/* Kesh — protagonist scale (400px desktop / 200px mobile), width set directly on img */}
          <Reveal>
            <div className="relative flex w-full shrink-0 justify-center md:w-[45%] md:justify-end">
              {/* Ink stain behind Kesh — terracota, low opacity, lower z-index */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-0 z-0 hidden text-terracota md:block"
                width="320"
                height="320"
                viewBox="0 0 240 240"
                fill="currentColor"
                style={{ opacity: 0.18 }}
              >
                <path d="M120 30 C 170 30, 200 70, 195 120 C 210 160, 180 200, 130 205 C 90 220, 50 190, 55 140 C 40 100, 70 40, 120 30 Z" />
              </svg>
              <div className="relative z-10">
                {/* mobile 200px, desktop 400px — exact width on the img via fixed prop */}
                <div className="md:hidden">
                  <KeshCharacter pose="neutral" size={200} fixed className="animate-float" />
                </div>
                <div className="hidden md:block">
                  <KeshCharacter pose="neutral" size={400} fixed className="animate-float" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </NotebookSection>

      <Divider />

      {/* ===== Section 2 — El porqué de Keshup ===== */}
      <NotebookSection tone="cream" className="!py-24">
        <Reveal>
          <div className="relative mx-auto max-w-2xl">
            <WashiTape variant="teal" rotate={-3} className="-top-3 left-8" width={104} />
            <div
              className="relative bg-paper px-8 py-10 shadow-paper"
              style={{ borderRadius: '6px 9px 7px 10px', border: '1px solid rgba(61,43,34,0.12)' }}
            >
              <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-teal">
                {a.why.eyebrow}
              </span>
              <p className="mt-4 font-kalam text-xl leading-relaxed text-ink/85">
                {a.why.body}
              </p>
            </div>
          </div>
        </Reveal>
      </NotebookSection>

      <Divider />

      {/* ===== Section 3 — Cómo trabajo (sticky-note cards + Kesh in center) ===== */}
      <NotebookSection tone="kraft" className="relative !py-24">
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 text-terracota"
          style={{ opacity: 0.05 }}
        />
        <Reveal>
          <SectionTitle eyebrow={a.how.eyebrow} title={a.how.title} align="center" className="mb-14" />
        </Reveal>

        {/* Mobile: Kesh on top, centered, 120px */}
        <Reveal>
          <div className="mb-10 flex justify-center md:hidden">
            <KeshCharacter pose="escribiendo-1" size={120} fixed className="animate-float" />
          </div>
        </Reveal>

        {/* Desktop: 5-column grid. Cards in cols 1,2,4,5; Kesh in col 3 (center),
            dropped +20px, rotated -3deg, writing pose 220px. */}
        <div className="relative hidden md:grid md:grid-cols-5 md:items-start md:gap-6">
          {a.how.cards.map((card, i) => {
            const col = i < 2 ? i + 1 : i + 2; // skip col 3 for Kesh
            return (
              <Reveal key={i}>
                <div
                  className="relative col-start-1 w-full max-w-md"
                  style={{
                    gridColumnStart: col,
                    transform: `rotate(${CARD_ROTATIONS[i]}deg)`,
                  }}
                >
                  <WashiTape
                    variant={CARD_TAPE_VARIANTS[i]}
                    rotate={CARD_TAPE_ROTATIONS[i]}
                    className={`-top-3 ${CARD_TAPE_OFFSETS[i]}`}
                    width={88}
                  />
                  <StickyNote
                    color={CARD_TAPE_VARIANTS[i]}
                    rotate={0}
                    width="w-full"
                    className={`text-lg ${CARD_ALIGN[i] === 'center' ? 'text-center' : 'text-left'}`}
                  >
                    {card}
                  </StickyNote>
                </div>
              </Reveal>
            );
          })}

          {/* Kesh in the center column — writing, dropped +20px, rotated -3deg, 240px */}
          <Reveal>
            <div
              className="pointer-events-none col-start-3 row-start-1 flex justify-center"
              style={{ transform: 'translateY(20px) rotate(-3deg)' }}
            >
              <KeshCharacter pose="escribiendo-1" size={240} fixed className="animate-float" />
            </div>
          </Reveal>
        </div>

        {/* Mobile: stacked cards */}
        <div className="grid gap-10 sm:gap-14 md:hidden">
          {a.how.cards.map((card, i) => (
            <Reveal key={i}>
              <div
                className="relative mx-auto w-full max-w-md"
                style={{ transform: `rotate(${CARD_ROTATIONS[i]}deg)` }}
              >
                <WashiTape
                  variant={CARD_TAPE_VARIANTS[i]}
                  rotate={CARD_TAPE_ROTATIONS[i]}
                  className={`-top-3 ${CARD_TAPE_OFFSETS[i]}`}
                  width={88}
                />
                <StickyNote
                  color={CARD_TAPE_VARIANTS[i]}
                  rotate={0}
                  width="w-full"
                  className={`text-lg ${CARD_ALIGN[i] === 'center' ? 'text-center' : 'text-left'}`}
                >
                  {card}
                </StickyNote>
              </div>
            </Reveal>
          ))}
        </div>
      </NotebookSection>

      <Divider />

      {/* ===== Section 4 — Lo que quiero que sientas ===== */}
      <NotebookSection tone="cream" className="relative !py-28">
        {/* Background doodle — loose ink swirl */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-1/2 hidden -translate-y-1/2 text-teal/15 md:block"
          width="220"
          height="160"
          viewBox="0 0 220 160"
          fill="none"
        >
          <path
            d="M10 80 C 30 20, 70 20, 80 70 C 90 120, 130 130, 150 80 C 170 30, 200 50, 210 90"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M40 110 C 60 100, 80 105, 90 115"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
        <Reveal>
          <div className="relative mx-auto max-w-xl text-center">
            <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-teal">
              {a.feel.eyebrow}
            </span>
            <p className="mt-6 font-kalam text-2xl leading-relaxed text-ink/85">
              {a.feel.body}
            </p>
          </div>
        </Reveal>
        {/* Kesh peeking from bottom-right — 220px desktop / 110px mobile,
            half cut by section edge, overflow visible. */}
        <Reveal>
          <div
            className="pointer-events-none absolute bottom-0 right-4 z-10 overflow-visible md:right-12"
            style={{ transform: 'translateY(45%) rotate(3.5deg)' }}
          >
            <div className="md:hidden">
              <KeshCharacter pose="sentado-2" size={110} fixed className="opacity-85" />
            </div>
            <div className="hidden md:block">
              <KeshCharacter pose="sentado-2" size={220} fixed className="opacity-85" />
            </div>
          </div>
        </Reveal>
      </NotebookSection>

      <Divider />

      {/* ===== Section 5 — De dónde viene la inspiración ===== */}
      <NotebookSection tone="cream" className="!py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-teal">
              {a.inspiration.eyebrow}
            </span>
            <p className="mt-6 font-kalam text-xl leading-relaxed text-ink/80">
              {a.inspiration.body}
            </p>

            {/* Inspiration row — 48px solid brand-colored icons, alternated */}
            <div className="mt-12 flex items-end justify-center gap-12 sm:gap-16">
              <Book size={48} strokeWidth={2} className="text-terracota" fill="rgba(181,70,27,0.12)" />
              <Coffee size={48} strokeWidth={2} className="text-mustard" fill="rgba(212,160,23,0.12)" />
              <Monitor size={48} strokeWidth={2} className="text-terracota" fill="rgba(181,70,27,0.12)" />
              <Volume2 size={48} strokeWidth={2} className="text-mustard" fill="rgba(212,160,23,0.12)" />
            </div>

            {/* Kesh sitting with a coffee cup + hand-drawn steam — 220px desktop / 110px mobile */}
            <div className="relative mt-10 flex justify-center">
              <div className="relative">
                <div className="md:hidden">
                  <KeshCharacter pose="sentado-1" size={110} fixed className="animate-float" />
                </div>
                <div className="hidden md:block">
                  <KeshCharacter pose="sentado-1" size={220} fixed className="animate-float" />
                </div>
                {/* Small coffee cup overlaid near Kesh's hands */}
                <svg
                  aria-hidden="true"
                  className="absolute"
                  style={{ bottom: '22%', left: '52%' }}
                  width="34"
                  height="40"
                  viewBox="0 0 34 40"
                  fill="none"
                >
                  <path
                    d="M6 14 L6 30 C 6 34, 10 36, 14 36 L20 36 C 24 36, 28 34, 28 30 L28 14 Z"
                    fill="#F5EDE1"
                    stroke="#3D2B22"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M28 18 C 33 18, 33 26, 28 26"
                    stroke="#3D2B22"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
                {/* Hand-drawn steam — 3 curved strokes rising from the cup */}
                <svg
                  aria-hidden="true"
                  className="absolute"
                  style={{ bottom: '40%', left: '54%' }}
                  width="24"
                  height="44"
                  viewBox="0 0 24 44"
                  fill="none"
                >
                  <path d="M6 42 C 2 34, 10 30, 6 22 C 2 14, 10 10, 6 2" stroke="#3D2B22" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
                  <path d="M14 42 C 10 34, 18 30, 14 22 C 10 14, 18 10, 14 2" stroke="#3D2B22" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
                  <path d="M20 40 C 17 33, 23 29, 20 22" stroke="#3D2B22" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </NotebookSection>

      <Divider />

      {/* ===== Section 6 — Cita destacada (bloque sólido óxido) ===== */}
      <section className="relative overflow-hidden bg-terracota px-5 py-28 sm:px-8">
        {/* Dot grid texture in cream */}
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 text-paper"
          style={{ opacity: 0.13 }}
        />
        {/* Fine diagonal stripes — second texture layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 0.07,
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent 0 8px, rgba(245,237,225,0.5) 8px 9px)',
          }}
        />
        <Reveal>
          <div className="relative mx-auto max-w-3xl text-center">
            <blockquote className="font-kalam text-2xl font-bold leading-snug text-paper sm:text-3xl">
              “{a.quote.text}”
            </blockquote>
            {/* KeshHead 90px to the LEFT of the signature, vertically centered */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <KeshHead size={90} />
              <cite className="font-kalam text-2xl not-italic text-paper/90">
                {a.quote.author}
              </cite>
            </div>
          </div>
        </Reveal>
      </section>

      <Divider />

      {/* ===== Section 7 — Cierre suave ===== */}
      <NotebookSection tone="cream" className="!py-28">
        <Reveal>
          <div className="mx-auto flex max-w-xl flex-col items-center gap-8 text-center">
            <p className="font-kalam text-xl leading-relaxed text-ink/80">
              {a.closing.body}
            </p>
            {/* Kesh + CTA in the same horizontal row — Kesh 180px desktop / 90px mobile */}
            <div className="flex items-center gap-5">
              <div className="w-[90px] md:w-[180px]">
                <KeshCharacter pose="señalando" size={180} fixed className="animate-float" />
              </div>
              <CTAButton to="/portfolio" variant="primary">
                {a.closing.cta}
              </CTAButton>
            </div>
          </div>
        </Reveal>
      </NotebookSection>
    </>
  );
}
