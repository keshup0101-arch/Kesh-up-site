import { useLanguage } from '../context/LanguageContext';
import Hero from '../components/ui/Hero';
import NotebookSection from '../components/ui/NotebookSection';
import SectionTitle from '../components/ui/SectionTitle';
import CTAButton from '../components/ui/CTAButton';
import Stamp from '../components/ui/Stamp';
import CircleStamp from '../components/ui/CircleStamp';
import StickyNote from '../components/ui/StickyNote';
import ProjectCard from '../components/ui/ProjectCard';
import KeshHead from '../components/ui/KeshHead';
import { projects } from '../data/projects';

export default function Home() {
  const { t } = useLanguage();
  const featured = projects.slice(0, 3);

  // Broken-grid: each card gets its own rotation, vertical offset, scale,
  // inset, and internal layout variant so they don't read as the same
  // component repeated 3× — only the content changes.
  const cardLayout = [
    {
      rotate: -6, offset: 22, scale: 1, washi: 'mustard' as const,
      inset: 0, variant: 'standard' as const,
    },
    {
      rotate: 5, offset: -20, scale: 1.07, washi: 'teal' as const,
      inset: 10, variant: 'tall-photo' as const,
    },
    {
      rotate: -2, offset: 12, scale: 0.93, washi: 'paper' as const,
      inset: -8, variant: 'overlay-badge' as const,
    },
  ];

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden notebook-lines">
        <Hero
          eyebrow={t.home.hero.eyebrow}
          title={
            <>
              {/* Whole title in Kalam; the accent word gets the marker scribble */}
              {t.home.hero.title.replace(t.home.hero.titleAccent, '').trim()}{' '}
              <span className="relative inline-block text-terracota">
                {t.home.hero.titleAccent}
                <svg
                  className="pointer-events-none absolute -bottom-2 left-0 text-terracota"
                  width="100%"
                  height="14"
                  viewBox="0 0 200 14"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Hand-drawn marker underline: two slightly offset strokes for
                      an irregular, hand-marked feel rather than a straight border. */}
                  <path
                    d="M4 6 C 48 2, 96 11, 150 5 S 196 8, 198 5"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 9 C 52 5, 98 12, 152 7 S 194 10, 197 8"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                </svg>
              </span>
            </>
          }
          subtitle={t.home.hero.subtitle}
          ctaPrimary={{ label: t.home.hero.ctaPrimary, to: '/portfolio' }}
          ctaSecondary={{ label: t.home.hero.ctaSecondary, to: '/contacto' }}
          keshPose="saludando"
          keshSpeech={t.home.hero.keshSpeech}
          doodleArrowLabel={t.home.hero.doodleArrowLabel}
        />

        {/* Author signature stamp — "hecho a mano / since 2026", placed near
            the hero so the page reads as an artisanal signed product. Enlarged
            for legibility at a glance. */}
        <div className="pointer-events-none absolute bottom-4 right-6 hidden md:block">
          <CircleStamp
            line1={t.footer.stampLine1}
            line2={t.footer.stampLine2}
            rotate={-8}
            size={132}
          />
        </div>
      </section>

      {/* ===== SEWN TEAR-OFF SEAM between hero and featured =====
          Perforation dots + stitching dashes span the full page width so the
          divider reads as one continuous torn seam, not floating text. */}
      <div className="relative w-full">
        <div className="stitching opacity-70" />
        <div className="perforation -mt-1" />
        <div className="relative mt-4 flex items-center justify-center gap-3">
          <Stamp text={t.home.preview.sectionEyebrow} rotate={-4} color="#2B6E6E" className="text-sm" />
          <span className="font-kalam text-sm italic text-ink/50">
            {t.home.preview.sectionTitle}
          </span>
        </div>
      </div>

      {/* ===== PORTFOLIO PREVIEW ===== */}
      <NotebookSection id="preview" className="relative" tone="cream">
        {/* Secondary paper sheet behind the section, peeking from the edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-8 bottom-8 hidden md:block"
          style={{
            transform: 'rotate(1.2deg)',
            background: 'rgba(245, 237, 225, 0.5)',
            border: '1px solid rgba(61, 43, 34, 0.08)',
            borderRadius: '9px 7px 10px 8px',
            boxShadow: '7px 12px 24px -8px rgba(61,43,34,0.2)',
          }}
        />

        <div className="relative">
          <SectionTitle
            eyebrow={t.home.preview.sectionEyebrow}
            title={t.home.preview.sectionTitle}
            align="center"
            className="relative z-20 mb-12"
          />
          <p className="relative z-20 mx-auto -mt-8 mb-14 max-w-xl text-center font-work text-base text-ink/70">
            {t.home.preview.sectionSubtitle}
          </p>

          {/* Broken grid — explicit per-card offsets/scales/insets/variants,
              not a uniform row. On desktop the cards overlap slightly. */}
          <div className="relative z-10">
            {/* Group elevation: a large diffuse shadow behind the whole card cluster,
               so the section reads as a single sheet floating over the background. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-6 bottom-2 hidden rounded-[40px] md:block"
              style={{
                background: 'rgba(61, 43, 34, 0.1)',
                filter: 'blur(28px)',
                transform: 'translateY(14px)',
              }}
            />
            <div className="relative grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {featured.map((project, i) => {
                const layout = cardLayout[i] ?? cardLayout[0];
                return (
                  <div key={project.id} className="reveal is-visible" style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}>
                    <ProjectCard
                      project={project}
                      rotate={layout.rotate}
                      offset={layout.offset}
                      scale={layout.scale}
                      washiVariant={layout.washi}
                      inset={layout.inset}
                      variant={layout.variant}
                      className={i === 1 ? 'lg:-mt-6' : ''}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* "View full portfolio" — now a hand-drawn CTAButton, not a plain link */}
          <div className="mt-16 flex justify-center">
            <CTAButton to="/portfolio" variant="secondary">
              {t.home.preview.viewAll}
            </CTAButton>
          </div>
        </div>
      </NotebookSection>

      {/* ===== QUOTE BAND — a solid teal page of the sketchbook, not beige =====
          Cream text on solid teal, with a diagonal dot-grid texture so this
          strip reads as a distinctly different surface from the paper pages. */}
      <section className="relative overflow-hidden bg-teal px-5 py-20 sm:px-8 sm:py-24">
        {/* Diagonal dot grid texture in cream — gives the solid color block a
            distinct surface texture so it doesn't read as a flat colored div. */}
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 text-paper"
          style={{ opacity: 0.12 }}
        />
        {/* Fine diagonal stripes — a second texture layer for richness */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 0.06,
            backgroundImage:
              'repeating-linear-gradient(45deg, transparent 0 8px, rgba(245,237,225,0.5) 8px 9px)',
          }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          {/* Small stitching marks framing the quote, in cream */}
          <div
            className="mx-auto mb-6 w-24"
            style={{
              height: '2px',
              backgroundImage:
                'repeating-linear-gradient(to right, rgba(245,237,225,0.5) 0 6px, transparent 6px 12px)',
            }}
          />
          <blockquote className="font-kalam text-2xl font-bold leading-snug text-paper sm:text-3xl">
            “{t.home.quote.text}”
          </blockquote>

          {/* Signature with Kesh's head — a clean vectorial portrait, as if he
              literally said it. Sized to the height of the two-line quote. */}
          <div className="mt-6 flex items-center justify-center gap-2.5">
            <KeshHead size={44} />
            <cite className="font-kalam text-lg not-italic text-paper/90">
              {t.home.quote.author}
            </cite>
          </div>

          <div
            className="mx-auto mt-6 w-24"
            style={{
              height: '2px',
              backgroundImage:
                'repeating-linear-gradient(to right, rgba(245,237,225,0.5) 0 6px, transparent 6px 12px)',
            }}
          />
        </div>

        {/* "Kesh approved" approval stamp — enlarged for legibility */}
        <div className="pointer-events-none absolute bottom-6 right-8 hidden md:block">
          <CircleStamp
            line1={t.home.quote.approvedLine1}
            line2={t.home.quote.approvedLine2}
            rotate={-9}
            color="#F5EDE1"
            size={140}
          />
        </div>
      </section>

      {/* ===== CLOSING CTA — solid mustard block, dark ink text for contrast ===== */}
      <section className="relative overflow-hidden bg-mustard px-5 py-20 sm:px-8 sm:py-24">
        {/* Diagonal dot grid texture in ink, low opacity */}
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 text-ink"
          style={{ opacity: 0.1 }}
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          {/* washi tape on both top corners — visibly textured, anchoring the
              CTA sheet to the page. */}
          <span
            aria-hidden="true"
            className="absolute -top-3 left-8 h-7 w-24 rotate-[-4deg] bg-teal/70 shadow-[3px_4px_6px_-1px_rgba(61,43,34,0.25)]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(48deg, transparent 0 7px, rgba(61,43,34,0.14) 7px 11px), repeating-linear-gradient(132deg, transparent 0 13px, rgba(245,237,225,0.18) 13px 18px)',
            }}
          />
          <span
            aria-hidden="true"
            className="absolute -top-3 right-8 h-7 w-24 rotate-[4deg] bg-terracota/70 shadow-[3px_4px_6px_-1px_rgba(61,43,34,0.25)]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(48deg, transparent 0 7px, rgba(61,43,34,0.14) 7px 11px), repeating-linear-gradient(132deg, transparent 0 13px, rgba(245,237,225,0.18) 13px 18px)',
            }}
          />
          <Stamp text={t.home.closing.stampText} rotate={-3} color="#3D2B22" />
          <p className="max-w-md font-kalam text-lg leading-snug text-ink">
            {t.home.closing.note}
          </p>
          <CTAButton to="/contacto" variant="primary">
            {t.home.closing.cta}
          </CTAButton>

          {/* a small sticky note for warmth */}
          <StickyNote color="teal" rotate={3} className="absolute -bottom-6 -right-4 hidden sm:block">
            {t.footer.signoff}
          </StickyNote>
        </div>
      </section>
    </>
  );
}
