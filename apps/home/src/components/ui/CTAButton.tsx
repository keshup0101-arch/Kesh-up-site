import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary';

type Props = {
  children: ReactNode;
  variant?: Variant;
  to?: string;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

const VARIANT_STYLES: Record<Variant, string> = {
  primary:
    'bg-teal text-paper border-teal hover:bg-teal/90 hover:-translate-y-0.5',
  secondary:
    'bg-transparent text-terracota border-terracota/60 hover:border-terracota hover:bg-terracota/5 hover:-translate-y-0.5',
};

/**
 * CTAButton — hand-drawn notebook button.
 * Irregular border-radius (never uniform SaaS pill), directional paper shadow,
 * and on hover a hand-drawn marker underline draws left→right via
 * stroke-dashoffset (250ms) beneath the label.
 */
export default function CTAButton({
  children,
  variant = 'primary',
  to,
  className = '',
  ...rest
}: Props) {
  const base = `group relative inline-flex items-center justify-center gap-2 radius-hand border-2 px-6 py-3 font-work text-sm font-semibold transition-all duration-200 shadow-soft ${VARIANT_STYLES[variant]}`;

  const scribble = (
    <svg
      className="pointer-events-none absolute -bottom-1.5 left-1/2 h-2.5 w-[85%] -translate-x-1/2 overflow-visible text-current opacity-70"
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="cta-scribble"
        d="M2 5 C 22 1, 48 7, 72 3 S 98 6, 98 4"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={100}
      />
    </svg>
  );

  if (to) {
    if (to.startsWith('/')) {
      return (
        <Link to={to} className={`${base} ${className}`}>
          <span>{children}</span>
          {scribble}
        </Link>
      );
    }
    return (
      <a href={to} className={`${base} ${className}`}>
        <span>{children}</span>
        {scribble}
      </a>
    );
  }

  return (
    <button className={`${base} ${className}`} {...rest}>
      <span>{children}</span>
      {scribble}
    </button>
  );
}
