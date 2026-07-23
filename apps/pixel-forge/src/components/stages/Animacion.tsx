import { useEffect, useRef, useState } from 'react';

interface AnimacionProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

const SPRITE_FRAMES = 8;

const SPRITE_FRAME_URLS = [
  'https://i.imgur.com/ufG4Y54.png',
  'https://i.imgur.com/Gt7Mx1u.png',
  'https://i.imgur.com/q7gbw7n.png',
  'https://i.imgur.com/0oZ6RQg.png',
  'https://i.imgur.com/iEiI0y7.png',
  'https://i.imgur.com/mxNHVWm.png',
  'https://i.imgur.com/ySxOVzA.png',
  'https://i.imgur.com/aIiI23T.png',
];

const RIG_URL = 'https://i.imgur.com/NkGtr48.png';

/**
 * Stage 3: Animación
 * Shows a spritesheet grid of a walk cycle with real frame images,
 * rig demonstration image, and sprite animation on hover/tap/keyboard.
 */
export function Animacion({ sectionProgress, reducedMotion }: AnimacionProps) {
  const [playingFrame, setPlayingFrame] = useState<number | null>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [rigDrawn, setRigDrawn] = useState(false);
  const playTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (sectionProgress > 0.2 && !rigDrawn) {
      setRigDrawn(true);
    }
  }, [sectionProgress, rigDrawn]);

  const playAnimation = (frameIndex: number) => {
    if (reducedMotion) {
      setPlayingFrame(frameIndex);
      return;
    }
    if (playTimerRef.current) clearInterval(playTimerRef.current);
    if (stopTimerRef.current) clearTimeout(stopTimerRef.current);

    setPlayingFrame(frameIndex);
    let frame = 0;
    playTimerRef.current = setInterval(() => {
      frame = (frame + 1) % SPRITE_FRAMES;
      setCurrentFrame(frame);
    }, 100);

    stopTimerRef.current = setTimeout(() => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
      setPlayingFrame(null);
      setCurrentFrame(0);
    }, 4000);
  };

  useEffect(() => {
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
    };
  }, []);

  return (
    <section
      data-stage-id="anim"
      className="relative min-h-screen w-full timeline-grid bg-anim-bg flex flex-col items-center justify-center overflow-hidden py-20"
    >
      {/* Stage label */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 z-10">
        <div className="font-mono text-[10px] text-anim-vibrant/50 uppercase tracking-widest">
          Stage 03
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-anim-vibrant2 mt-1">
          Animación
        </h2>
        <p className="font-mono text-xs text-anim-vibrant/60 mt-1 max-w-xs">
          Rigging, timing, and life
        </p>
      </div>

      {/* Timeline ruler at top */}
      <div className="absolute top-24 left-0 right-0 h-6 opacity-30 pointer-events-none">
        <div className="flex h-full">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 border-l ${i % 5 === 0 ? 'border-anim-vibrant/40' : 'border-anim-vibrant/15'}`}
            >
              {i % 5 === 0 && (
                <span className="font-mono text-[7px] text-anim-vibrant/40 pl-1">
                  {String(i).padStart(2, '0')}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 pt-16">
        <p className="font-mono text-xs text-anim-vibrant/50 mb-8 text-center">
          Walk cycle — 8 frames @ 10fps. Hover or tap a frame to see it move.
        </p>

        {/* Spritesheet grid */}
        <div
          className="grid grid-cols-4 gap-4 md:gap-5 max-w-3xl mx-auto"
          role="group"
          aria-label="Sprite animation frames"
        >
          {Array.from({ length: SPRITE_FRAMES }, (_, i) => {
            const isPlaying = playingFrame === i;
            const displayFrame = isPlaying ? currentFrame : i;
            return (
              <div key={i} className="relative">
                <button
                  onClick={() => playAnimation(i)}
                  onFocus={() => playAnimation(i)}
                  aria-label={`Play walk cycle frame ${i + 1}`}
                  className="group relative w-full aspect-square bg-anim-surface border border-anim-vibrant/20 rounded overflow-hidden transition-all duration-300 hover:border-brand-300 hover:scale-105 focus-visible:border-brand-300 focus-visible:scale-105"
                >
                  {/* Frame number */}
                  <span className="absolute top-1 left-1.5 font-mono text-[8px] text-anim-vibrant/40 z-10">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Sprite frame image */}
                  <img
                    src={SPRITE_FRAME_URLS[displayFrame]}
                    alt={`Walk cycle frame ${displayFrame + 1}`}
                    className="absolute inset-0 w-full h-full object-contain p-2"
                    draggable={false}
                  />

                  {/* Color grading overlay */}
                  <div className="absolute inset-0 bg-anim-vibrant/5 mix-blend-soft-light pointer-events-none" />

                  {/* Playing indicator */}
                  {isPlaying && (
                    <div className="absolute bottom-1 right-1.5 flex items-center gap-1 z-10">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-300 animate-pulse" />
                      <span className="font-mono text-[7px] text-brand-300 uppercase">live</span>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Rig demonstration panel */}
        <div className="mt-14 max-w-3xl mx-auto">
          <div className="font-mono text-[10px] text-anim-vibrant/40 uppercase tracking-widest mb-3">
            Rig Construction
          </div>
          <div className="relative w-full aspect-[2/1] bg-anim-surface border border-anim-vibrant/20 rounded overflow-hidden">
            <img
              src={RIG_URL}
              alt="Character rig skeleton with joints and bones"
              className="w-full h-full object-contain p-4"
              style={{
                opacity: rigDrawn ? 1 : 0,
                transition: reducedMotion ? 'none' : 'opacity 1s ease-out',
              }}
              draggable={false}
            />
            {/* Color grading overlay */}
            <div className="absolute inset-0 bg-anim-vibrant/5 mix-blend-soft-light pointer-events-none" />
            <div className="absolute bottom-2 right-3 font-mono text-[8px] text-anim-vibrant/30 z-10">
              {rigDrawn ? 'rig: complete' : 'rig: pending...'}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] text-anim-vibrant/40 uppercase tracking-widest animate-pulse-soft">
        scroll to continue ↓
      </div>
    </section>
  );
}
