type Props = {
  className?: string;
  color?: string;
  width?: number | string;
};

/**
 * Hand-drawn underline stroke rendered as an SVG, used under section titles
 * to reinforce the handwritten sketchbook feel (pairs with the Kalam font).
 */
export default function DoodleUnderline({
  className = '',
  color = '#B5461B',
  width = '100%',
}: Props) {
  return (
    <svg
      className={`pointer-events-none block ${className}`}
      width={width}
      height="10"
      viewBox="0 0 200 10"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 6 C 40 2, 80 8, 120 4 S 190 7, 198 4"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
