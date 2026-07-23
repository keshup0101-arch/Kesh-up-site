import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export type CursorMode = 'default' | 'grab' | 'look' | 'open';

const LABELS: Record<CursorMode, string> = {
  default: '',
  grab: 'Tocar',
  look: 'Mirar',
  open: 'Abrir',
};

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // Tight spring: keeps a hint of smoothing without any perceptible lag behind the pointer.
  const sx = useSpring(x, { stiffness: 1200, damping: 60, mass: 0.15 });
  const sy = useSpring(y, { stiffness: 1200, damping: 60, mass: 0.15 });
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) return;

    const move = (e: MouseEvent) => {
      // Set position immediately — no rAF batching, so the cursor never trails a frame behind.
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      const z = t?.closest('[data-cursor]') as HTMLElement | null;
      setMode((z?.dataset.cursor as CursorMode) || 'default');
    };
    const leave = () => setVisible(false);
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [x, y]);

  const label = LABELS[mode];
  const active = mode !== 'default';

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference"
      style={{ x: sx, y: sy }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative flex items-center justify-center rounded-full border border-bone/80"
        animate={{
          width: active ? 64 : 10,
          height: active ? 64 : 10,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {active && (
          <span className="font-sans text-[9px] uppercase tracking-wide-luxe text-bone">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
