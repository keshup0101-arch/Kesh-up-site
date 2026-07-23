import type { ReactNode } from 'react';
import DoodleUnderline from './DoodleUnderline';

type Props = {
  eyebrow?: string;
  title: string;
  align?: 'left' | 'center';
  underlineColor?: string;
  /** Optional small Kesh or doodle rendered beside the title. */
  aside?: ReactNode;
  className?: string;
};

/**
 * SectionTitle — a Kalam heading with a hand-drawn underline beneath it,
 * plus an optional eyebrow label and an aside element (e.g. a small Kesh).
 */
export default function SectionTitle({
  eyebrow,
  title,
  align = 'left',
  underlineColor = '#B5461B',
  aside,
  className = '',
}: Props) {
  const isCenter = align === 'center';
  return (
    <div
      className={`flex flex-col gap-2 ${isCenter ? 'items-center text-center' : 'items-start text-left'} ${className}`}
    >
      {eyebrow && (
        <span className="font-kalam text-sm font-normal uppercase tracking-[0.2em] text-teal">
          {eyebrow}
        </span>
      )}
      <div className={`flex items-end gap-4 ${isCenter ? 'justify-center' : ''}`}>
        <h2 className="font-kalam text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {aside}
      </div>
      <DoodleUnderline
        width={isCenter ? '180' : '140'}
        color={underlineColor}
        className={isCenter ? 'mx-auto' : ''}
      />
    </div>
  );
}
