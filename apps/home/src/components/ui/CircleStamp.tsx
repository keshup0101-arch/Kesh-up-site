type Props = {
  line1: string;
  line2: string;
  rotate?: number;
  color?: string;
  size?: number;
  className?: string;
};

/**
 * CircleStamp — a round inked "signature" stamp (e.g. "HECHO A MANO / SINCE 2026").
 * Uses an SVG with a circular dashed border + rough inner ring so it reads as
 * a rubber stamp pressed on paper, not a clean vector circle. Rotates slightly
 * and has an ink-bleed filter for an artisanal, signed-product feel.
 */
export default function CircleStamp({
  line1,
  line2,
  rotate = -6,
  color = '#B5461B',
  size = 92,
  className = '',
}: Props) {
  const clamped = Math.max(-8, Math.min(8, rotate));
  return (
    <span
      className={`inline-flex items-center justify-center ${className}`}
      style={{
        transform: `rotate(${clamped}deg)`,
        width: size,
        height: size,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
        style={{ color, filter: 'drop-shadow(0.5px 0.5px 0 rgba(61,43,34,0.18))' }}
      >
        {/* Outer ring — heavier dashed stroke to read clearly at small sizes */}
        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3.5" strokeDasharray="4 2.5" opacity="0.95" />
        {/* Inner ring — slightly rough */}
        <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        {/* Small star marks at top and bottom */}
        <path d="M50 12 L51 16 L55 15 L52 18 L53 22 L50 19 L47 22 L48 18 L45 15 L49 16 Z" fill="currentColor" opacity="0.85" />
        <path d="M50 88 L51 84 L55 85 L52 82 L53 78 L50 81 L47 78 L48 82 L45 85 L49 84 Z" fill="currentColor" opacity="0.85" />
        {/* Text — full opacity for legibility */}
        <text
          x="50"
          y="46"
          textAnchor="middle"
          fontFamily="'Kalam', cursive"
          fontSize="10"
          fontWeight="bold"
          fill="currentColor"
          letterSpacing="0.5"
        >
          {line1}
        </text>
        <text
          x="50"
          y="60"
          textAnchor="middle"
          fontFamily="'Kalam', cursive"
          fontSize="9"
          fontWeight="bold"
          fill="currentColor"
          letterSpacing="1"
        >
          {line2}
        </text>
      </svg>
    </span>
  );
}
