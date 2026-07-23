import { useMemo } from 'react';

interface ModeladoProps {
  sectionProgress: number;
  reducedMotion: boolean;
}

const WIREFRAME_URL = 'https://i.imgur.com/ho5wgPq.png';
const VOLUME_URL = 'https://i.imgur.com/wYDoLsn.png';
const TEXTURE_URL = 'https://i.imgur.com/TEx2pig.png';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Stage 2: Modelado
 * Three model evolution images crossfaded by scroll progress:
 * wireframe → volume → textured final.
 */
export function Modelado({ sectionProgress, reducedMotion }: ModeladoProps) {
  const stageProgress = Math.min(1, Math.max(0, (sectionProgress - 0.1) / 0.7));

  // Crossfade opacities for the three stages
  const { wireOpacity, volOpacity, texOpacity } = useMemo(() => {
    const wire = clamp01(1 - (stageProgress - 0.25) / 0.2);
    const vol = clamp01((stageProgress - 0.3) / 0.15) * clamp01(1 - (stageProgress - 0.6) / 0.15);
    const tex = clamp01((stageProgress - 0.65) / 0.15);
    return { wireOpacity: wire, volOpacity: vol, texOpacity: tex };
  }, [stageProgress]);

  const stageLabel = useMemo(() => {
    if (stageProgress < 0.3) return 'Wireframe';
    if (stageProgress < 0.6) return 'Volume';
    if (stageProgress < 0.8) return 'Texture';
    return 'Final Model';
  }, [stageProgress]);

  const transitionStyle = reducedMotion ? {} : { transition: 'opacity 0.1s linear' };

  return (
    <section
      data-stage-id="model"
      className="relative min-h-screen w-full viewport-grid bg-model-bg flex items-center justify-center overflow-hidden"
    >
      {/* Coordinate axes */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 pointer-events-none" viewBox="0 0 600 600">
        <line x1="300" y1="300" x2="500" y2="300" stroke="#5a9abf" strokeWidth="1" />
        <line x1="300" y1="300" x2="300" y2="100" stroke="#ff7a3d" strokeWidth="1" />
        <line x1="300" y1="300" x2="200" y2="400" stroke="#5eff8b" strokeWidth="1" />
        <text x="505" y="305" fill="#5a9abf" fontSize="10" fontFamily="monospace">X</text>
        <text x="295" y="95" fill="#ff7a3d" fontSize="10" fontFamily="monospace">Y</text>
        <text x="185" y="410" fill="#5eff8b" fontSize="10" fontFamily="monospace">Z</text>
      </svg>

      {/* Stage label */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 z-10">
        <div className="font-mono text-[10px] text-model-cool/50 uppercase tracking-widest">
          Stage 02
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-model-cool2 mt-1">
          Modelado
        </h2>
        <p className="font-mono text-xs text-model-cool/60 mt-1 max-w-xs">
          Wireframe to textured form
        </p>
      </div>

      {/* Stage indicator badge */}
      <div className="absolute top-8 right-8 md:top-12 md:right-20 z-10">
        <div className="font-mono text-[10px] text-model-cool/40 uppercase tracking-widest mb-1">
          Current State
        </div>
        <div className="font-mono text-sm text-brand-300 bg-model-surface px-3 py-1.5 border border-model-grid rounded">
          {stageLabel}
        </div>
      </div>

      {/* Model images — crossfaded by scroll, enlarged container matching Concept Art */}
      <div className="relative w-full h-screen flex items-center justify-center">
        <div
          className={`group relative w-[720px] max-w-[94vw] h-[660px] max-h-[74vh] transition-transform duration-700 hover:scale-[1.03] ${
            reducedMotion ? '' : 'animate-float-char'
          }`}
        >
          {/* Ambient glow behind the model, breathing slowly, tinted cool for this stage */}
          {!reducedMotion && (
            <div
              className="absolute inset-0 -z-10 rounded-full bg-model-cool2/25 blur-3xl animate-glow-pulse"
              aria-hidden="true"
            />
          )}
          <img
            src={WIREFRAME_URL}
            alt="Character wireframe model — polygon mesh"
            className="absolute inset-0 w-full h-full object-contain"
            style={{ opacity: wireOpacity, mixBlendMode: 'screen', ...transitionStyle }}
            draggable={false}
          />
          <img
            src={VOLUME_URL}
            alt="Character model with shaded volume"
            className="absolute inset-0 w-full h-full object-contain"
            style={{ opacity: volOpacity, ...transitionStyle }}
            draggable={false}
          />
          <img
            src={TEXTURE_URL}
            alt="Final textured character model"
            className="absolute inset-0 w-full h-full object-contain"
            style={{ opacity: texOpacity, ...transitionStyle }}
            draggable={false}
          />
          {/* Color grading overlay — cool technical mood */}
          <div className="absolute inset-0 bg-model-cool/10 mix-blend-soft-light pointer-events-none" />
        </div>
      </div>

      {/* Progress timeline at bottom */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-md px-8 z-10">
        <div className="flex items-center justify-between mb-2">
          {['Wireframe', 'Volume', 'Texture', 'Final'].map((label, i) => {
            const threshold = i / 4;
            const isActive = stageProgress >= threshold;
            return (
              <div key={label} className="flex flex-col items-center gap-1">
                <div
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    isActive ? 'bg-brand-300' : 'bg-white/20'
                  }`}
                />
                <span
                  className={`font-mono text-[8px] uppercase tracking-wider transition-colors ${
                    isActive ? 'text-brand-300/80' : 'text-white/20'
                  }`}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
        <div className="h-px w-full bg-white/10 relative">
          <div
            className="absolute top-0 left-0 h-px bg-brand-300 transition-all duration-150"
            style={{ width: `${stageProgress * 100}%` }}
          />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] text-model-cool/40 uppercase tracking-widest animate-pulse-soft">
        scroll to evolve the model ↓
      </div>
    </section>
  );
}
