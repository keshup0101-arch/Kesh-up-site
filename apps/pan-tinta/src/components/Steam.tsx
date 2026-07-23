import { useEffect, useRef, useState } from 'react';

/**
 * Cyclical coffee steam. Renders a few blurred, rising puffs whose opacity
 * is gated by a slow on/off cycle (so steam appears and dissolves rather
 * than being constant). Overall visibility is scaled by the global
 * --steam-opacity so it reacts to the light state (more visible in warm
 * afternoon light, more neutral in the morning).
 */
export default function Steam({
  width = 120,
  height = 200,
  className = '',
  style,
}: {
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [cycle, setCycle] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef(performance.now());

  useEffect(() => {
    // 22s cycle: ~6s rising visible, then rest
    const DURATION = 22000;
    const loop = () => {
      const elapsed = (performance.now() - startRef.current) % DURATION;
      const VISIBLE = 9000; // 4s fade in + 5s hold + transition out
      setCycle(elapsed < VISIBLE ? 1 : 0);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className={`steam-wrap ${className}`}
      style={
        {
          '--steam-cycle': cycle,
          width,
          height,
          ...style,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      <div className="steam-puff" />
      <div className="steam-puff" />
      <div className="steam-puff" />
      <div className="steam-puff" />
    </div>
  );
}
