import { useLight, lightToCssVars } from '@/light/TimeContext';
import CinematicPhoto from '@/components/CinematicPhoto';
import { MapPin, Clock } from 'lucide-react';

/**
 * Closing — a quiet, unhurried invitation to stay rather than to buy.
 * Hours, location, and a final line that reinforces "this is a pause,
 * not a transaction".
 */
export default function Closing() {
  const { state } = useLight();
  const vars = lightToCssVars(state) as React.CSSProperties;

  return (
    <section className="relative px-6 py-28" style={vars}>
      <div className="mx-auto max-w-3xl text-center">
        <CinematicPhoto
          src="https://images.pexels.com/photos/34094296/pexels-photo-34094296.jpeg?auto=compress&cs=tinysrgb&w=1200"
          alt="Interior cálido de la cafetería Pan & Tinta"
          ratio="16 / 9"
          className="mx-auto max-w-2xl"
        />

        <h2 className="mt-12 font-display text-3xl font-light leading-snug text-[color:var(--fg)] sm:text-4xl">
          Quédate un rato más.
          <br />
          <span className="italic text-[color:var(--fg)]/80">
            Esto no es una transacción, es una pausa.
          </span>
        </h2>

        <div className="mx-auto mt-10 grid max-w-xl gap-6 sm:grid-cols-2">
          <div className="flex flex-col items-center gap-1.5">
            <Clock className="text-[color:var(--fg)]/60" size={20} />
            <p className="font-display text-sm uppercase tracking-[0.2em] text-[color:var(--fg)]/55">
              Horario
            </p>
            <p className="font-display text-[15px] text-[color:var(--fg)]/85">
              Martes a domingo
              <br />
              7:00 — 21:00
            </p>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <MapPin className="text-[color:var(--fg)]/60" size={20} />
            <p className="font-display text-sm uppercase tracking-[0.2em] text-[color:var(--fg)]/55">
              Dónde
            </p>
            <p className="font-display text-[15px] text-[color:var(--fg)]/85">
              Calle del Olvido 14
              <br />
              barrio de las Letras
            </p>
          </div>
        </div>

        <div className="relative mt-16 inline-block">
          <span className="coffee-ring" aria-hidden="true" />
          <p className="relative font-hand text-2xl text-[color:var(--fg)]/70">
            — Pan &amp; Tinta
          </p>
        </div>
      </div>
    </section>
  );
}
