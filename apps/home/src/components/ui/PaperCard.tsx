import type { ReactNode } from 'react';
import WashiTape from './WashiTape';

type Props = {
  children: ReactNode;
  /** Decorative rotation in degrees, clamped between -5 and 5. */
  rotate?: number;
  washi?: boolean;
  washiVariant?: 'mustard' | 'teal' | 'paper';
  washiCorner?: 'top-left' | 'top-right';
  className?: string;
  onClick?: () => void;
  as?: 'div' | 'article' | 'section';
};

/**
 * PaperCard — the base "piece of paper" surface of the sketchbook.
 * Directional shadow (single light source), irregular hand-cut corners,
 * optional washi tape on a corner, decorative rotation kept between 2° and 5°.
 */
export default function PaperCard({
  children,
  rotate = 0,
  washi = false,
  washiVariant = 'mustard',
  washiCorner = 'top-left',
  className = '',
  onClick,
  as = 'div',
}: Props) {
  const clamped = Math.max(-5, Math.min(5, rotate));
  const Tag = as;
  const washiPosition =
    washiCorner === 'top-left'
      ? '-top-3 -left-3'
      : '-top-3 -right-3';

  return (
    <Tag
      onClick={onClick}
      className={`relative bg-paper p-6 shadow-paper transition-transform duration-300 hover:-translate-y-1 hover:shadow-paper-lg ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={{
        transform: `rotate(${clamped}deg)`,
        borderRadius: '7px 9px 6px 8px',
        border: '1px solid rgba(61, 43, 34, 0.14)',
      }}
    >
      {washi && <WashiTape variant={washiVariant} className={washiPosition} />}
      {children}
    </Tag>
  );
}
