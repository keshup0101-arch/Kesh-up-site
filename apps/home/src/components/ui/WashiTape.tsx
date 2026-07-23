type WashiVariant = 'mustard' | 'teal' | 'paper';

type Props = {
  variant?: WashiVariant;
  rotate?: number;
  className?: string;
  width?: number | string;
};

const VARIANT_STYLES: Record<WashiVariant, string> = {
  mustard: 'bg-mustard/70',
  teal: 'bg-teal/55',
  paper: 'bg-paper/80 border border-ink/15',
};

/**
 * Washi tape — a semi-transparent decorative strip placed at the corners of
 * cards and notes to evoke a sketchbook where things are taped to the page.
 *
 * The stripe pattern is deliberately stronger than a faint hint, and a soft
 * directional shadow underneath simulates the tape lifting the paper corner.
 */
export default function WashiTape({
  variant = 'mustard',
  rotate = -3,
  className = '',
  width = 88,
}: Props) {
  const clamped = Math.max(-5, Math.min(5, rotate));
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-7 ${VARIANT_STYLES[variant]} shadow-[3px_4px_6px_-1px_rgba(61,43,34,0.25)] ${className}`}
      style={{
        width,
        transform: `rotate(${clamped}deg)`,
        /* Visible diagonal weave — alternating translucent bands so the tape
           reads as patterned washi, not a flat colored rectangle. */
        backgroundImage:
          'repeating-linear-gradient(48deg, transparent 0 7px, rgba(61,43,34,0.14) 7px 11px), repeating-linear-gradient(132deg, transparent 0 13px, rgba(245,237,225,0.18) 13px 18px)',
      }}
    />
  );
}
