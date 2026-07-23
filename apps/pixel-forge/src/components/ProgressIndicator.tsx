import { STAGES } from '@/constants';
import type { StageId } from '@/constants';

interface ProgressIndicatorProps {
  activeStageIndex: number;
  sectionProgress: Record<string, number>;
  onJump: (id: StageId) => void;
}

export function ProgressIndicator({
  activeStageIndex,
  sectionProgress,
  onJump,
}: ProgressIndicatorProps) {
  return (
    <>
      {/* Desktop: vertical rail on right side */}
      <nav
        aria-label="Pipeline navigation"
        className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-1"
      >
        <div className="absolute top-0 bottom-0 w-px bg-white/10 left-1/2 -translate-x-1/2" />
        {STAGES.map((stage, i) => {
          const isActive = i === activeStageIndex;
          const isComplete = i < activeStageIndex;
          const progress = sectionProgress[stage.id] ?? 0;
          return (
            <button
              key={stage.id}
              onClick={() => onJump(stage.id)}
              aria-label={`Jump to ${stage.label}`}
              aria-current={isActive ? 'step' : undefined}
              className="group relative flex items-center gap-3 py-2.5"
            >
              {/* Label */}
              <span
                className={`font-mono text-[10px] uppercase tracking-widest transition-all duration-300 whitespace-nowrap ${
                  isActive
                    ? 'text-brand-300 opacity-100 translate-x-0'
                    : 'text-white/40 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
                }`}
              >
                {String(i + 1).padStart(2, '0')} {stage.label}
              </span>
              {/* Node */}
              <span className="relative flex items-center justify-center w-4 h-4">
                <span
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-3.5 h-3.5 bg-brand-300 shadow-[0_0_12px_#5eff8b]'
                      : isComplete
                        ? 'w-2.5 h-2.5 bg-brand-500/60'
                        : 'w-2 h-2 bg-white/20 group-hover:bg-white/40'
                  }`}
                />
                {isActive && progress > 0 && (
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 16 16">
                    <circle
                      cx="8"
                      cy="8"
                      r="6.5"
                      fill="none"
                      stroke="#5eff8b"
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                    <circle
                      cx="8"
                      cy="8"
                      r="6.5"
                      fill="none"
                      stroke="#5eff8b"
                      strokeWidth="1"
                      strokeDasharray={`${progress * 40.84} 40.84`}
                      className="transition-all duration-150"
                    />
                  </svg>
                )}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile: horizontal bar at top */}
      <nav
        aria-label="Pipeline navigation"
        className="fixed top-0 left-0 right-0 z-40 md:hidden flex items-center justify-center gap-2 px-4 py-3 bg-black/40 backdrop-blur-sm border-b border-white/5"
      >
        {STAGES.map((stage, i) => {
          const isActive = i === activeStageIndex;
          const isComplete = i < activeStageIndex;
          return (
            <button
              key={stage.id}
              onClick={() => onJump(stage.id)}
              aria-label={`Jump to ${stage.label}`}
              aria-current={isActive ? 'step' : undefined}
              className="flex items-center gap-2"
            >
              <span
                className={`font-mono text-[9px] uppercase tracking-wider transition-colors ${
                  isActive ? 'text-brand-300' : isComplete ? 'text-brand-500/60' : 'text-white/30'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              {i < STAGES.length - 1 && (
                <span className="w-4 h-px bg-white/10" />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
