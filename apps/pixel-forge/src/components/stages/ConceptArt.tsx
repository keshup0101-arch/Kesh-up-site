import { useRef } from 'react';

interface ConceptArtProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

const SKETCH_URL = 'https://i.imgur.com/9jSNDrQ.png';
const COLORED_URL = 'https://i.imgur.com/rNp82QT.png';

/**
 * Stage 1: Concept Art
 * Shows a line-art sketch of the character that progressively
 * colorizes as the user scrolls, with floating designer notes and arrows.
 */
export function ConceptArt({ sectionProgress, reducedMotion }: ConceptArtProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const colorProgress = Math.min(1, Math.max(0, (sectionProgress - 0.15) / 0.6));
  const revealPercent = colorProgress * 100;

  return (
    <section
      ref={sectionRef}
      data-stage-id="concept"
      className="relative min-h-screen w-full paper-texture bg-concept-bg flex items-center justify-center overflow-hidden"
    >
      {/* Scattered reference props at edges */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="absolute top-12 left-8 w-16 h-16 opacity-40" viewBox="0 0 64 64">
          <rect x="8" y="28" width="48" height="4" rx="2" fill="#3a2e22" />
          <rect x="8" y="36" width="36" height="3" rx="1.5" fill="#3a2e22" />
          <rect x="8" y="42" width="44" height="3" rx="1.5" fill="#3a2e22" />
        </svg>
        <svg className="absolute bottom-16 right-12 w-12 h-12 opacity-30" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="20" fill="none" stroke="#3a2e22" strokeWidth="1" />
          <circle cx="24" cy="24" r="14" fill="none" stroke="#3a2e22" strokeWidth="0.5" />
          <circle cx="24" cy="24" r="8" fill="none" stroke="#3a2e22" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Stage label */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 z-10">
        <div className="font-mono text-[10px] text-concept-warm/50 uppercase tracking-widest">
          Stage 01
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-concept-paper mt-1">
          Concept Art
        </h2>
        <p className="font-mono text-xs text-concept-warm/60 mt-1 max-w-xs">
          From blank page to first vision
        </p>
      </div>

      {/* Main artwork area */}
      <div className="relative w-full max-w-5xl mx-auto px-4 pt-32 pb-20 flex items-center justify-center">
        {/* Image container — 720px wide, shared by both layers */}
        <div
          className={`group relative w-[720px] max-w-[94vw] h-[660px] max-h-[74vh] transition-transform duration-700 hover:scale-[1.03] ${
            reducedMotion ? '' : 'animate-float-char'
          }`}
        >
          {/* Ambient glow behind the character, breathing slowly */}
          {!reducedMotion && (
            <div
              className="absolute inset-0 -z-10 rounded-full bg-brand-300/20 blur-3xl animate-glow-pulse"
              aria-hidden="true"
            />
          )}

          {/* Sketch layer (always visible) */}
          <img
            src={SKETCH_URL}
            alt="Line sketch of Nova character — pencil draft"
            className="absolute inset-0 w-full h-full object-contain"
            draggable={false}
          />

          {/* Colored layer — revealed via clip-path driven by scroll progress */}
          <img
            src={COLORED_URL}
            alt="Colored version of Nova character — final concept art"
            className="absolute inset-0 w-full h-full object-contain"
            style={{
              clipPath: `inset(0 0 ${100 - revealPercent}% 0)`,
              transition: reducedMotion ? 'none' : 'clip-path 0.1s linear',
            }}
            draggable={false}
          />

          {/* Color grading overlay — warm tones for concept art mood */}
          <div className="absolute inset-0 bg-concept-warm/10 mix-blend-soft-light pointer-events-none" />

          {/* Scan line at colorization edge */}
          {colorProgress > 0.02 && colorProgress < 0.98 && !reducedMotion && (
            <div
              className="absolute left-0 right-0 h-px bg-brand-300 shadow-[0_0_8px_#5eff8b] z-20"
              style={{ top: `${revealPercent}%` }}
            />
          )}

          {/* Designer notes */}
          <DesignerNote
            text="cool the palette here — shift to cold tones"
            className="absolute -left-8 top-20 md:-left-32"
            reducedMotion={reducedMotion}
          />
          <DesignerNote
            text="silhouette needs to read from 30m away"
            className="absolute -right-4 top-44 md:-right-40"
            reducedMotion={reducedMotion}
          />
          <DesignerNote
            text="orb = core mechanic. make it POP."
            className="absolute -right-2 bottom-24 md:-right-36"
            reducedMotion={reducedMotion}
            accent
          />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] text-concept-warm/40 uppercase tracking-widest animate-pulse-soft">
        scroll to paint ↓
      </div>
    </section>
  );
}

interface DesignerNoteProps {
  text: string;
  className?: string;
  reducedMotion: boolean;
  accent?: boolean;
}

function DesignerNote({ text, className, reducedMotion, accent }: DesignerNoteProps) {
  return (
    <div
      className={`${className} max-w-[140px] md:max-w-[180px] z-20`}
      style={{ animation: reducedMotion ? 'none' : 'float-note 5s ease-in-out infinite' }}
    >
      <div
        className={`relative bg-concept-paper/95 p-3 shadow-lg rotate-[-2deg] ${
          accent ? 'border-l-2 border-brand-300' : ''
        }`}
      >
        <p className="font-hand text-sm md:text-base text-concept-ink leading-tight">{text}</p>
        {/* Tape effect */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-brand-300/20 rotate-2" />
      </div>
      {/* Arrow */}
      <svg className="absolute -bottom-4 right-0 w-16 h-8" viewBox="0 0 64 32">
        <path
          d="M60 4 Q40 10 10 28 M10 28 L18 24 M10 28 L16 32"
          fill="none"
          stroke={accent ? '#5eff8b' : '#3a2e22'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
