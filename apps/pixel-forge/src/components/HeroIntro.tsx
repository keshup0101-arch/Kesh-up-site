import { useEffect, useMemo, useRef, useState } from 'react';
import { STUDIO } from '@/constants';

interface HeroIntroProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

interface BootLine {
  text: string;
  delay: number;
}

const BOOT_LINES: BootLine[] = [
  { text: '> initializing pixel-forge engine v2.4.1...', delay: 200 },
  { text: '> loading shader pipeline... OK', delay: 350 },
  { text: '> mounting asset stream... OK', delay: 240 },
  { text: '> loading concept art layer... OK', delay: 400 },
  { text: '> compiling animation rig... OK', delay: 280 },
  { text: '> linking physics engine... OK', delay: 320 },
  { text: '> generating mesh volumes... OK', delay: 260 },
  { text: '> mixing audio buffers... OK', delay: 380 },
  { text: '> warming particle systems... OK', delay: 220 },
  { text: '> calibrating render context... OK', delay: 300 },
  { text: '> optimizing render pipeline... OK', delay: 340 },
  { text: '> compiling creative process...', delay: 360 },
  { text: '> READY.', delay: 280 },
];

const PROGRESS_LABELS = [
  'loading assets...',
  'linking modules...',
  'compiling shaders...',
  'optimizing render pipeline...',
  'finalizing build...',
];

export function HeroIntro({ onComplete, reducedMotion }: HeroIntroProps) {
  const [progress, setProgress] = useState(0);
  const [typedName, setTypedName] = useState('');
  const [bootLines, setBootLines] = useState<string[]>([]);
  const [phase, setPhase] = useState<'boot' | 'name' | 'done'>('boot');

  // Always call the latest onComplete without making it a dependency of the
  // boot-sequence effects below — that would restart the whole sequence
  // any time the parent passes a new function reference (e.g. on re-render).
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Pre-compute ambient particle positions (stable across re-renders)
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: 1.5 + Math.random() * 2.5,
        duration: 6 + Math.random() * 8,
        delay: Math.random() * 6,
        driftX: `${(Math.random() - 0.5) * 80}px`,
        driftY: `${-40 - Math.random() * 80}px`,
      })),
    [],
  );

  useEffect(() => {
    if (reducedMotion) {
      setBootLines(BOOT_LINES.map((l) => l.text));
      setTypedName(STUDIO.name);
      setProgress(100);
      const t = setTimeout(() => {
        setPhase('done');
        onCompleteRef.current();
      }, 500);
      return () => clearTimeout(t);
    }

    // `cancelled` is a second safety net alongside clearTimeout: even if a
    // pending callback still fires (e.g. React StrictMode's dev-only double
    // effect invocation), it becomes a no-op instead of touching state.
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const addLine = (index: number) => {
      if (cancelled) return;
      // Bounds are checked with the line already looked up, so there is no
      // way to read `.text` off an out-of-range (undefined) entry.
      const line = BOOT_LINES[index];
      if (!line) {
        setProgress(70);
        setPhase('name');
        return;
      }
      setBootLines((prev) => [...prev, line.text]);
      setProgress(Math.round(((index + 1) / BOOT_LINES.length) * 70));
      timeoutId = setTimeout(() => addLine(index + 1), line.delay);
    };

    timeoutId = setTimeout(() => addLine(0), 200);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [reducedMotion]);

  // Type the studio name
  useEffect(() => {
    if (phase !== 'name' || reducedMotion) return;
    let charIndex = 0;
    const nameTimer = setInterval(() => {
      if (charIndex <= STUDIO.name.length) {
        setTypedName(STUDIO.name.slice(0, charIndex));
        setProgress(70 + Math.round((charIndex / STUDIO.name.length) * 30));
        charIndex++;
      } else {
        clearInterval(nameTimer);
        setProgress(100);
        setTimeout(() => {
          setPhase('done');
          onCompleteRef.current();
        }, 800);
      }
    }, 90);
    return () => clearInterval(nameTimer);
  }, [phase, reducedMotion]);

  if (phase === 'done') return null;

  const progressLabel =
    PROGRESS_LABELS[Math.min(PROGRESS_LABELS.length - 1, Math.floor((progress / 100) * PROGRESS_LABELS.length))];

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-code-bg transition-opacity duration-700 opacity-100">
      {/* Technical grid background */}
      <div className="absolute inset-0 hero-grid pointer-events-none" />

      {/* Ambient particles */}
      {!reducedMotion && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map((p, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-brand-300"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--drift-x': p.driftX,
                '--drift-y': p.driftY,
                animation: `hero-particle-drift ${p.duration}s ease-in-out ${p.delay}s infinite`,
                boxShadow: '0 0 6px rgba(94, 255, 139, 0.6)',
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}

      {/* Radial glow behind title */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(94, 255, 139, 0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Scan line effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-brand-300/5 to-transparent"
          style={{ animation: reducedMotion ? 'none' : 'scan-line 3s linear infinite' }}
        />
      </div>

      {/* CRT scanlines overlay */}
      <div className="absolute inset-0 hero-scanlines pointer-events-none" />

      {/* Vignette */}
      <div className="absolute inset-0 hero-vignette pointer-events-none" />

      {/* Boot log */}
      <div className="relative w-full max-w-2xl px-8 mb-10 z-10">
        <div className="font-mono text-xs text-brand-300/60 space-y-0.5 min-h-[280px]">
          {bootLines.map((line, i) => (
            <div key={i} className="animate-fade-in flex items-center">
              <span className="text-brand-300/30 mr-1.5 select-none">{String(i + 1).padStart(2, '0')}</span>
              <span className={line.endsWith('READY.') ? 'text-brand-300 font-bold' : ''}>
                {line}
              </span>
            </div>
          ))}
          {/* Blinking cursor on last line while still booting */}
          {phase === 'boot' && !reducedMotion && (
            <span className="inline-block w-2 h-3 bg-brand-300 animate-blink ml-7" />
          )}
        </div>
      </div>

      {/* Studio name */}
      <div className="relative text-center z-10">
        <h1
          className={`font-display font-bold text-5xl md:text-7xl tracking-tight text-white ${
            !reducedMotion && typedName.length === STUDIO.name.length ? 'hero-glitch' : ''
          }`}
          style={{
            textShadow: '0 0 30px rgba(94, 255, 139, 0.4), 0 0 60px rgba(94, 255, 139, 0.15)',
          }}
        >
          {typedName}
          {phase === 'name' && !reducedMotion && (
            <span className="inline-block w-3 h-12 md:h-16 bg-brand-300 ml-2 animate-blink align-middle" />
          )}
        </h1>
        <p className="mt-4 font-mono text-sm text-white/40 tracking-widest uppercase flex items-center justify-center gap-2">
          {/* Live indicator dot */}
          <span className="relative flex items-center justify-center w-2 h-2">
            <span className="absolute w-2 h-2 rounded-full bg-brand-300 animate-ping opacity-75" />
            <span className="w-1.5 h-1.5 rounded-full bg-brand-300" />
          </span>
          {STUDIO.tagline}
        </p>
      </div>

      {/* Progress bar */}
      <div className="relative mt-10 w-full max-w-md px-8 z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">
            compiling
          </span>
          <span className="font-mono text-[10px] text-brand-300 tabular-nums">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
        <div className="relative h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <div
            className={`relative h-full bg-brand-300 rounded-full transition-all duration-300 ${
              !reducedMotion && progress < 100 ? 'hero-shimmer' : ''
            }`}
            style={{
              width: `${progress}%`,
              boxShadow: '0 0 8px rgba(94, 255, 139, 0.5)',
            }}
          />
        </div>
        {/* Dynamic status text */}
        <div className="mt-2 font-mono text-[10px] text-white/25 tracking-wide h-4">
          {progress < 100 ? progressLabel : 'build complete — launching'}
        </div>
      </div>

      {/* Skip hint */}
      {!reducedMotion && (
        <button
          onClick={onComplete}
          className="absolute bottom-8 right-8 font-mono text-[10px] text-white/20 hover:text-white/50 transition-colors uppercase tracking-widest z-10"
        >
          [skip intro]
        </button>
      )}
    </div>
  );
}
