import { useLight } from '@/light/TimeContext';
import { usePhotoGrade } from '@/lib/photoGrade';
import Steam from '@/components/Steam';
import { ChevronDown } from 'lucide-react';

/**
 * Hero — a full-bleed photograph of a steaming coffee cup as the 100vh
 * background. The global day-cycle light overlay is applied ON TOP of the
 * photo (multiply blend) so the photo re-grades with the time of day
 * without being replaced. Animated steam sits over the cup's mouth. A
 * gentle darkening at the bottom keeps the welcome text legible in every
 * light state.
 */
export default function Hero() {
  const { phaseLabel } = useLight();
  const grade = usePhotoGrade();

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* real photograph — full cover background */}
      <img
        src="https://i.imgur.com/ahCRfYx.jpeg"
        alt="Taza de café humeante sobre una mesa de madera"
        className="absolute inset-0 h-full w-full object-cover grade-photo"
        style={{ filter: `${grade.filter} brightness(${grade.bright})` }}
        fetchPriority="high"
        decoding="async"
      />

      {/* dynamic day-cycle colour wash applied ON TOP of the photo */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: 'var(--overlay)', mixBlendMode: 'multiply' }}
        aria-hidden="true"
      />
      {/* soft warm veil (soft-light) on top of the photo */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{ background: 'var(--veil)', mixBlendMode: 'soft-light' }}
        aria-hidden="true"
      />

      {/* steam positioned over the cup mouth in this specific photo */}
      <Steam
        width={130}
        height={210}
        style={{
          // the cup sits roughly centered-left in the photo, mouth around 44% / 41%
          top: '34%',
          left: '44%',
          transform: 'translateX(-50%)',
          zIndex: 4,
        }}
      />

      {/* bottom gradient for text legibility across all light states */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[55%]"
        style={{
          background:
            'linear-gradient(to top, rgba(20,12,6,0.72), rgba(20,12,6,0.28) 55%, transparent)',
        }}
        aria-hidden="true"
      />

      {/* welcome text */}
      <div className="relative z-10 px-6 text-center text-[#f3e7d2] fade-up">
        <p className="font-display text-sm uppercase tracking-[0.35em] opacity-70">
          Pan &amp; Tinta
        </p>
        <h1 className="mt-5 font-display text-4xl font-light leading-[1.15] drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-5xl md:text-6xl">
          Siéntate.
          <br />
          <span className="italic">El tiempo aquí</span> pasa distinto.
        </h1>
        <p className="mx-auto mt-6 max-w-md font-display text-[15px] leading-relaxed opacity-80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]">
          Una mesa de madera, una taza que aún humea, y la luz que entra
          despacio por la ventana. Ahora mismo es{' '}
          <span className="italic opacity-95">{phaseLabel.toLowerCase()}</span>.
        </p>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-[#f3e7d2]/70">
        <span className="font-display text-[11px] uppercase tracking-[0.3em]">Desliza</span>
        <ChevronDown className="mt-1 scroll-cue" size={20} />
      </div>
    </section>
  );
}
