import { useEffect, useRef } from 'react';
import type { StageMeta } from '@/constants';

interface ParticleFieldProps {
  activeStage: StageMeta;
  reducedMotion: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  size: number;
  color: string;
  alpha: number;
  char?: string;
}

const PARTICLE_COUNT_DESKTOP = 80;
const PARTICLE_COUNT_MOBILE = 35;
const PARTICLE_COUNT_REDUCED = 0;

const BINARY_CHARS = ['0', '1', '10', '01', '11'];

export function ParticleField({ activeStage, reducedMotion }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const stageRef = useRef(activeStage);
  const rafRef = useRef(0);

  useEffect(() => {
    stageRef.current = activeStage;
  }, [activeStage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const count = reducedMotion
      ? PARTICLE_COUNT_REDUCED
      : isMobile
        ? PARTICLE_COUNT_MOBILE
        : PARTICLE_COUNT_DESKTOP;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    const colors = stageRef.current.particleColors;
    particlesRef.current = Array.from({ length: count }, () => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      return {
        x,
        y,
        baseX: x,
        baseY: y,
        vx: 0,
        vy: 0,
        size: 1 + Math.random() * 2.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 0.2 + Math.random() * 0.4,
        char:
          stageRef.current.particleStyle === 'binary'
            ? BINARY_CHARS[Math.floor(Math.random() * BINARY_CHARS.length)]
            : undefined,
      };
    });

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onMouseLeave = () => {
      mouseRef.current.active = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, active: true };
      }
    };
    const onTouchEnd = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const style = stageRef.current.particleStyle;
      const mouse = mouseRef.current;
      const repelRadius = 120;
      const repelStrength = 0.04;
      const returnStrength = 0.008;
      const friction = 0.92;

      for (const p of particlesRef.current) {
        // Cursor interaction
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < repelRadius && dist > 0.1) {
            const force = (1 - dist / repelRadius) * repelStrength;
            // wire/binary particles attract slightly, others repel
            const direction = style === 'wire' || style === 'binary' ? -1 : 1;
            p.vx += (dx / dist) * force * 60 * direction;
            p.vy += (dy / dist) * force * 60 * direction;
          }
        }

        // Return to base position
        p.vx += (p.baseX - p.x) * returnStrength;
        p.vy += (p.baseY - p.y) * returnStrength;

        // Friction
        p.vx *= friction;
        p.vy *= friction;

        p.x += p.vx;
        p.y += p.vy;

        // Render
        ctx.globalAlpha = p.alpha;

        if (style === 'binary' && p.char) {
          ctx.fillStyle = p.color;
          ctx.font = `${Math.round(p.size * 5)}px "JetBrains Mono", monospace`;
          ctx.fillText(p.char, p.x, p.y);
        } else if (style === 'wire') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.stroke();
        } else if (style === 'spark') {
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        } else if (style === 'wave') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // pencil dust — soft circles
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    if (!reducedMotion) {
      rafRef.current = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      aria-hidden="true"
    />
  );
}
