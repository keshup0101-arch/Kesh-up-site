import { useLight, lightToCssVars } from '@/light/TimeContext';
import CinematicPhoto from '@/components/CinematicPhoto';

type Shot = {
  src: string;
  alt: string;
  ratio: string;
  caption: string;
  span?: 'large' | 'tall' | 'wide' | 'small';
};

const SHOTS: Shot[] = [
  {
    src: 'https://images.pexels.com/photos/34094296/pexels-photo-34094296.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Interior cálido de la cafetería con luz de tarde',
    ratio: '4 / 3',
    caption: 'La luz de las cinco, entrando por la ventana del fondo.',
    span: 'large',
  },
  {
    src: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Libros y una taza de café sobre una mesa de madera',
    ratio: '4 / 5',
    caption: 'El rincón de lectura. Uno se queda sin darse cuenta.',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/185576/pexels-photo-185576.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Barista preparando café en la barra',
    ratio: '4 / 3',
    caption: 'La barra, a las siete de la mañana. Todo empieza aquí.',
    span: 'small',
  },
  {
    src: 'https://images.pexels.com/photos/2074130/pexels-photo-2074130.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Luz dorada entrando por una ventana',
    ratio: '3 / 4',
    caption: 'La ventana de la esquina. A las cuatro, la luz se cuela así.',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/3747668/pexels-photo-3747668.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Taza de café con un libro abierto',
    ratio: '4 / 3',
    caption: 'Una taza, un libro, una hora que se va sola.',
    span: 'small',
  },
  {
    src: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Granos de café tostado en primer plano',
    ratio: '4 / 3',
    caption: 'Tueste del martes. El olor se queda toda la mañana.',
    span: 'small',
  },
];

/**
 * Cinematic gallery — editorial mood-board layout with varied photo sizes.
 * A large hero photo anchors the grid, surrounded by smaller shots that
 * complete the visual story of the place. Photos re-grade with the day
 * cycle and the section sits on the same wood texture as the menu.
 */
export default function Gallery() {
  const { state } = useLight();
  const vars = lightToCssVars(state) as React.CSSProperties;

  return (
    <section className="menu-table relative overflow-hidden px-4 py-20 md:py-24" style={vars} id="local">
      <div className="menu-light-pool pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-[960px]">
        <header className="mb-10 text-center md:mb-12">
          <p className="font-display text-xs uppercase tracking-[0.35em] text-[color:var(--fg)]/50">
            El local
          </p>
          <h2 className="mt-3 font-display text-3xl font-light text-[color:var(--fg)] sm:text-4xl">
            Como visto en una <span className="italic">película lenta</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-display text-[15px] text-[color:var(--fg)]/65">
            Las mismas fotos cambian de tono con la hora. Míralas de nuevo
            cuando el sol esté más bajo.
          </p>
        </header>

        {/* mood-board grid — varied sizes, editorial feel */}
        <div className="gallery-grid">
          {SHOTS.map((s) => {
            const cls = s.span === 'large' ? 'gallery-large' : s.span === 'tall' ? 'gallery-tall' : 'gallery-small';
            return (
              <figure key={s.src} className={`gallery-item ${cls}`} data-cursor="view">
                <CinematicPhoto src={s.src} alt={s.alt} ratio={s.ratio} />
                <figcaption className="mt-2 font-display text-[13px] italic text-[color:var(--fg)]/60">
                  {s.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
