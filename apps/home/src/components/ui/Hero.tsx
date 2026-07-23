import CTAButton from './CTAButton';
import KeshCharacter, { type KeshPose } from './KeshCharacter';

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  ctaPrimary: { label: string; to: string };
  ctaSecondary: { label: string; to: string };
  keshPose?: KeshPose;
  keshSpeech?: string;
  doodleArrowLabel?: string;
};

/**
 * Hero — the high-impact opening of the Home page.
 * Kesh is the visual protagonist (large, overlapping the welcome card) and
 * the text sits on a secondary sheet of paper for the layered notebook feel.
 */
export default function Hero({
  eyebrow,
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
  keshPose = 'saludando',
  keshSpeech,
  doodleArrowLabel,
}: Props) {
  return (
    <div className="relative mx-auto w-full max-w-6xl px-5 pt-20 pb-10 sm:px-8 md:pt-28">
      <div className="relative grid grid-cols-1 items-start gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-4">
        {/* ===== Secondary paper sheet behind the text ===== */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-2 top-2 bottom-0 hidden md:block"
          style={{
            transform: 'rotate(-1.5deg)',
            background: 'rgba(245, 237, 225, 0.55)',
            border: '1px solid rgba(61, 43, 34, 0.1)',
            borderRadius: '8px 10px 7px 9px',
            boxShadow: '6px 10px 20px -6px rgba(61,43,34,0.18)',
          }}
        />

        {/* Text column — sits higher than Kesh to break the centered symmetry */}
        <div className="relative order-2 md:order-1 md:-mt-2 md:px-6 md:py-5">
          <span className="inline-block rotate-[-2deg] rounded-sm bg-teal/10 px-3 py-1 font-kalam text-sm text-teal shadow-soft">
            {eyebrow}
          </span>
          {/* Whole title in Kalam (the handwritten font), not just the accent */}
          <h1 className="mt-4 font-kalam text-4xl font-bold leading-[1.08] text-ink sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl pr-2 font-work text-base leading-relaxed text-ink/80 sm:text-lg md:pr-4">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-start gap-3">
            <CTAButton to={ctaPrimary.to} variant="primary">
              {ctaPrimary.label}
            </CTAButton>
            {/* Secondary CTA "escapes" the row — tilted and dropped so it reads
                as if it slipped out of the tidy composition. */}
            <CTAButton
              to={ctaSecondary.to}
              variant="secondary"
              className="translate-y-3 rotate-[3deg]"
            >
              {ctaSecondary.label}
            </CTAButton>
          </div>

          {/* hand-drawn arrow pointing to primary CTA */}
          {doodleArrowLabel && (
            <div className="mt-5 flex items-center gap-2 pl-1">
              <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true" className="text-terracota">
                <path d="M4 8 C 14 22, 24 30, 40 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M40 34 L34 28 M40 34 L33 37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </svg>
              <span className="font-kalam text-base text-terracota">{doodleArrowLabel}</span>
            </div>
          )}
        </div>

        {/* ===== Kesh column — enlarged, sits lower than the text to break symmetry ===== */}
        <div className="relative order-1 flex justify-center md:order-2 md:-ml-6 md:mt-16">
          <KeshCharacter
            pose={keshPose}
            size={340}
            speech={keshSpeech}
            className="animate-float md:translate-x-6"
            priority
          />
        </div>
      </div>

      {/* ===== Loose "creative mess" elements floating in the hero ===== */}
      {/* Paper clip */}
      <svg
        className="pointer-events-none absolute left-4 top-2 hidden text-ink/40 md:block"
        width="34"
        height="60"
        viewBox="0 0 34 60"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 4 C 22 2, 20 1, 18 1 C 16 1, 14 2, 14 4 L 14 42 C 14 48, 18 54, 24 54 C 30 54, 33 49, 33 44 C 33 39, 29 36, 24 36 C 19 36, 15 39, 15 44"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* Ink stain / blot — a bold organic color mark near Kesh, at scale. */}
      <svg
        className="pointer-events-none absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-teal md:block"
        width="180"
        height="150"
        viewBox="0 0 180 150"
        fill="currentColor"
        aria-hidden="true"
        style={{ opacity: 0.22 }}
      >
        <path d="M20 80 C 8 50, 40 18, 78 28 C 100 8, 140 18, 150 50 C 172 58, 168 96, 140 108 C 132 132, 92 140, 70 120 C 48 132, 18 116, 20 80 Z" />
        <circle cx="160" cy="130" r="5" opacity="0.7" />
        <circle cx="14" cy="40" r="4" opacity="0.6" />
      </svg>

    </div>
  );
}
