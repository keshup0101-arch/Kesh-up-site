import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

type Tone = 'cream' | 'beige' | 'kraft';

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Slight paper-tone shift per section so each reads as a different notebook page. */
  tone?: Tone;
};

const TONE_BG: Record<Tone, string> = {
  cream: 'transparent',
  beige: 'rgba(229, 214, 193, 0.28)',
  kraft: 'rgba(206, 186, 158, 0.32)',
};

/**
 * NotebookSection — a full-width "page" of the sketchbook.
 * Tone variation between sections reinforces the feeling of distinct pages
 * rather than one continuous scroll of the same paper.
 */
export default function NotebookSection({ children, className = '', id, tone = 'cream' }: Props) {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section id={id} className={`relative px-5 py-16 sm:px-8 sm:py-24 ${className}`}>
      {/* Full-width wash tint, fading at the edges so it blends into the body. */}
      {tone !== 'cream' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, transparent 0%, ${TONE_BG[tone]} 22%, ${TONE_BG[tone]} 78%, transparent 100%)`,
          }}
        />
      )}
      <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''} relative mx-auto w-full max-w-6xl`}>
        {children}
      </div>
    </section>
  );
}
