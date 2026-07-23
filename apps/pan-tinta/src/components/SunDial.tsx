import { useCallback, useRef } from 'react';
import { useLight } from '@/light/TimeContext';

/**
 * Discreet "sun dial" — a small circular dial fixed bottom-right. Drag around
 * the circle to scrub through the day. Maps the dial angle (0 at top, going
 * clockwise) to a day progress 0..1.
 */
export default function SunDial() {
  const { progress, setProgress, phaseLabel, manual, resumeAuto } = useLight();
  const dialRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const angleFromEvent = useCallback((clientX: number, clientY: number) => {
    const el = dialRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    let deg = Math.atan2(dx, -dy) * (180 / Math.PI);
    if (deg < 0) deg += 360;
    return deg / 360;
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    draggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setProgress(angleFromEvent(e.clientX, e.clientY), true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    setProgress(angleFromEvent(e.clientX, e.clientY), true);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    draggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* noop */
    }
  };

  const deg = progress * 360;
  const label = phaseLabel;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-1.5">
      <div
        ref={dialRef}
        className="sun-dial relative h-20 w-20 rounded-full"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="slider"
        aria-label="Reloj de sol — cambia la hora del día"
        aria-valuemin={0}
        aria-valuemax={1}
        aria-valuenow={Math.round(progress * 100)}
        aria-valuetext={label}
        tabIndex={0}
        data-cursor="drag"
      >
        <div className="absolute inset-0 rounded-full border border-[color:var(--fg)]/30 bg-[color:var(--bg)]/45 backdrop-blur-md shadow-lg" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * 360;
          const r = 30;
          const rad = (a - 90) * (Math.PI / 180);
          const x = 40 + Math.cos(rad) * r;
          const y = 40 + Math.sin(rad) * r;
          return (
            <span
              key={i}
              className="absolute h-1 w-px bg-[color:var(--fg)]/40"
              style={{
                left: x,
                top: y,
                transform: `translate(-50%, -50%) rotate(${a}deg)`,
              }}
            />
          );
        })}
        <div
          className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full"
          style={{
            background: 'radial-gradient(circle, #ffd479, #e8923a)',
            boxShadow: '0 0 10px 2px rgba(255, 190, 110, 0.7)',
            transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-30px)`,
            transition: 'transform 0.25s ease',
          }}
        />
        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--fg)]/50" />
      </div>
      <div className="text-center">
        <div className="font-display text-[11px] leading-none tracking-wide text-[color:var(--fg)]/80">
          {label}
        </div>
        {manual && (
          <button
            onClick={resumeAuto}
            className="mt-0.5 text-[9px] uppercase tracking-widest text-[color:var(--fg)]/45 hover:text-[color:var(--fg)]/70"
          >
            auto
          </button>
        )}
      </div>
    </div>
  );
}
