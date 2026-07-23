type Props = {
  text: string;
  rotate?: number;
  color?: string;
  /** Filled stamp (solid color background, cream text) vs. outlined ink stamp. */
  filled?: boolean;
  className?: string;
};

/**
 * Stamp — a rough, inked rubber-stamp badge (like an "approved" stamp).
 * The double outline + soft inner blur reads as ink bleeding into paper,
 * not a flat text label. Use `filled` for a solid color block with cream text
 * so category badges read with real contrast against the paper.
 */
export default function Stamp({
  text,
  rotate = -4,
  color = '#B5461B',
  filled = false,
  className = '',
}: Props) {
  const clamped = Math.max(-5, Math.min(5, rotate));
  return (
    <span
      className={`inline-flex items-center rounded-md border-[2.5px] border-current px-4 py-2 font-kalam text-lg font-bold uppercase tracking-[0.18em] ${className}`}
      style={{
        transform: `rotate(${clamped}deg)`,
        color: filled ? '#F5EDE1' : color,
        background: filled ? color : 'transparent',
        boxShadow: `0 0 0 1px ${color}33, inset 0 0 6px 1px ${color}22`,
        filter: 'drop-shadow(0 1px 0 rgba(61,43,34,0.12))',
        textShadow: '0.5px 0.5px 0 rgba(61,43,34,0.18)',
      }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}
