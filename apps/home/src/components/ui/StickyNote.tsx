import type { ReactNode } from 'react';

type NoteColor = 'mustard' | 'teal';

type Props = {
  children: ReactNode;
  color?: NoteColor;
  rotate?: number;
  width?: string;
  className?: string;
};

const COLOR_STYLES: Record<NoteColor, string> = {
  mustard: 'bg-mustard/85 text-ink',
  teal: 'bg-teal/85 text-paper',
};

/**
 * StickyNote — a small rotated square of "paper" with handwritten (Kalam)
 * content. Directional shadow so it reads as physically stuck to the page,
 * and a folded bottom corner (clip-path) for realism.
 */
export default function StickyNote({
  children,
  color = 'mustard',
  rotate = -2,
  width = 'w-44',
  className = '',
}: Props) {
  const clamped = Math.max(-5, Math.min(5, rotate));
  return (
    <div
      className={`relative ${width} p-6 font-kalam text-base leading-snug shadow-paper ${COLOR_STYLES[color]} ${className}`}
      style={{
        transform: `rotate(${clamped}deg)`,
        borderRadius: '3px 5px 4px 6px',
        /* Folded bottom-right corner — a small triangular notch only, so the
           rest of the note (including all of its text) stays fully visible
           no matter how tall the content makes the box grow. */
        clipPath:
          'polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)',
      }}
    >
      {children}
    </div>
  );
}
