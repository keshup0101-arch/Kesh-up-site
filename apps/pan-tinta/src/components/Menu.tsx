import { useLight, lightToCssVars } from '@/light/TimeContext';
import { usePhotoGrade } from '@/lib/photoGrade';
import Steam from '@/components/Steam';

type Drink = {
  name: string;
  story: string;
  ingredients: string[];
  price: string;
  ink: string;
  paper: string;
  edge: 'edge-a' | 'edge-b' | 'edge-c';
  rot: number;
  photo: string;
};

const DRINKS: Drink[] = [
  {
    name: 'Pour Over de la casa',
    story:
      'El primero que aprendí a preparar, mirando a mi abuela verter el agua en círculos lentos. Lo seguimos haciendo igual: despacio, sin prisa.',
    ingredients: ['Etiopía Yirgacheffe', 'filtro de papel', 'agua a 92°C'],
    price: '$4.20',
    ink: '#3b2a1a',
    paper: '#e7d8c0',
    edge: 'edge-a',
    rot: -2.4,
    photo: 'https://i.imgur.com/43NHEqi.jpeg',
  },
  {
    name: 'Flat White',
    story:
      'Llegó un australiano perdido una lluviosa tarde de junio y me enseñó a texturizar la leche hasta que brilla como pintura fresca. Nunca se fue.',
    ingredients: ['doble ristretto', 'leche entera vaporizada', 'microespuma'],
    price: '$4.80',
    ink: '#40291a',
    paper: '#ead9c2',
    edge: 'edge-b',
    rot: 1.8,
    photo: 'https://i.imgur.com/fI4VxFv.jpeg',
  },
  {
    name: 'Cortado del atardecer',
    story:
      'A las siete la luz se pone naranja y el café sabe distinto. Este es el de esa hora: mitad espresso, mitad leche, mitad silencio.',
    ingredients: ['espresso', 'leche cremada', 'una pizca de canela'],
    price: '$3.90',
    ink: '#3a2412',
    paper: '#e4d4ba',
    edge: 'edge-c',
    rot: -1.1,
    photo: 'https://i.imgur.com/AhOzI2C.jpeg',
  },
  {
    name: 'Capuchino de avellana',
    story:
      'En otoño tostamos avellanas del huerto de Marta. Las infusionamos en la leche una noche entera. El resultado es este capricho cálido.',
    ingredients: ['espresso', 'leche de avellana', 'miel cruda'],
    price: '$5.10',
    ink: '#43291a',
    paper: '#e8d8c0',
    edge: 'edge-a',
    rot: 2.6,
    photo: 'https://i.imgur.com/SuuImbo.jpeg',
  },
  {
    name: 'Chocolate & pan',
    story:
      'Para quien entra diciendo "hoy no quiero café". Chocolate negro a la taza, 70%, y una rebanada de pan de masa madre recién hecho.',
    ingredients: ['chocolate 70%', 'leche entera', 'pan de masa madre'],
    price: '$5.60',
    ink: '#3b2515',
    paper: '#e5d4b8',
    edge: 'edge-b',
    rot: -2.9,
    photo: 'https://i.imgur.com/k28zMN4.jpeg',
  },
  {
    name: 'Té de la tarde',
    story:
      'Una mezcla que armamos con hierbas del jardín: manzanilla, hierbaluisa, un toque de naranja. Para las tardes que no piden prisa.',
    price: '$3.40',
    ink: '#3a2a18',
    paper: '#e9dcc4',
    edge: 'edge-c',
    rot: 1.4,
    photo: 'https://i.imgur.com/Q8qbAmP.jpeg',
    ingredients: ['manzanilla', 'hierbaluisa', 'cáscara de naranja'],
  },
];

// absolute positions within the ~960px table area (md+); tuned for slight overlap
const POSITIONS: { top: string; left: string; width: string }[] = [
  { top: '0px', left: '20px', width: '290px' },
  { top: '20px', left: '330px', width: '280px' },
  { top: '40px', left: '620px', width: '285px' },
  { top: '430px', left: '60px', width: '285px' },
  { top: '450px', left: '350px', width: '280px' },
  { top: '470px', left: '630px', width: '285px' },
];

// decorative elements scattered between cards
const DECOR: { type: 'bean' | 'ring' | 'spoon' | 'clip'; top: string; left: string; rot: number; size?: number }[] = [
  { type: 'bean', top: '380px', left: '10px', rot: 14, size: 10 },
  { type: 'bean', top: '395px', left: '28px', rot: -22, size: 8 },
  { type: 'ring', top: '5px', left: '600px', rot: 0 },
  { type: 'spoon', top: '860px', left: '520px', rot: -8 },
  { type: 'clip', top: '415px', left: '355px', rot: 6 },
  { type: 'ring', top: '880px', left: '200px', rot: 0 },
];

export default function Menu() {
  const { state } = useLight();
  const vars = lightToCssVars(state) as React.CSSProperties;

  return (
    <section className="menu-table relative overflow-hidden px-4 py-20 md:py-24" style={vars} id="menu">
      {/* warm pool of light falling on the table center */}
      <div className="menu-light-pool pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-[960px]">
        <header className="mb-10 text-center md:mb-12">
          <p className="font-display text-xs uppercase tracking-[0.35em] text-[color:var(--fg)]/50">
            La mesa
          </p>
          <h2 className="mt-3 font-display text-3xl font-light text-[color:var(--fg)] sm:text-4xl">
            Recetas personales, <span className="italic">escritas a mano</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-display text-[15px] text-[color:var(--fg)]/65">
            No es una carta. Son notas que dejamos sobre la mesa, con la historia
            de cada taza y lo que cuesta, garabateado al margen.
          </p>
        </header>

        {/* steam */}
        <Steam
          width={130}
          height={160}
          className="hidden md:block"
          style={{ top: '-20px', left: '0px' }}
        />
        <Steam
          width={110}
          height={140}
          className="hidden md:block"
          style={{ top: '440px', right: '0px' }}
        />

        {/* card cluster — scattered on desktop, vertical on mobile */}
        <div className="relative">
          {/* decorative table elements (desktop only) */}
          <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
            {DECOR.map((d, i) => (
              <TableDecor key={i} {...d} />
            ))}
          </div>

          {/* desktop scattered cluster */}
          <div
            className="relative hidden md:block"
            style={{ height: '900px' }}
          >
            {DRINKS.map((d, i) => (
              <PaperCard key={d.name} drink={d} position={POSITIONS[i]} />
            ))}
          </div>

          {/* mobile vertical scroll */}
          <div className="flex flex-col items-center gap-8 md:hidden">
            {DRINKS.map((d) => (
              <PaperCard key={d.name} drink={d} mobile />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PaperCard({
  drink,
  position,
  mobile = false,
}: {
  drink: Drink;
  position?: { top: string; left: string; width: string };
  mobile?: boolean;
}) {
  const { state } = useLight();
  const vars = lightToCssVars(state) as React.CSSProperties;

  if (mobile) {
    return (
      <div
        data-cursor="view"
        style={{ transform: `rotate(${drink.rot}deg)`, maxWidth: '340px', width: '100%' }}
      >
        <article
          className={`paper-card ${drink.edge} rounded-[3px] p-5`}
          style={
            {
              '--paper-bg': drink.paper,
              '--paper-ink': drink.ink,
              ...vars,
            } as React.CSSProperties
          }
        >
          <CardInk drink={drink} />
        </article>
      </div>
    );
  }

  return (
    <div
      className="absolute"
      data-cursor="view"
      style={{
        top: position!.top,
        left: position!.left,
        width: position!.width,
        transform: `rotate(${drink.rot}deg)`,
      }}
    >
      <article
        className={`paper-card ${drink.edge} rounded-[3px] p-5`}
        style={
          {
            '--paper-bg': drink.paper,
            '--paper-ink': drink.ink,
            ...vars,
          } as React.CSSProperties
        }
      >
        <CardInk drink={drink} />
      </article>
    </div>
  );
}

function CardInk({ drink }: { drink: Drink }) {
  const grade = usePhotoGrade();

  return (
    <div className="relative z-[1]" style={{ color: drink.ink }}>
      {/* polaroid-style photo clavada sobre el papel */}
      <div className="mx-auto mb-4 w-[68%] max-w-[200px] bg-[#f8f3e8] p-2 pb-3 shadow-[0_3px_8px_rgba(40,25,10,0.28)]">
        <div className="overflow-hidden" style={{ aspectRatio: '1 / 1' }}>
          <img
            src={drink.photo}
            alt={drink.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover grade-photo"
            style={{ filter: `${grade.filter} brightness(${grade.bright})` }}
          />
        </div>
      </div>

      <h3 className="font-display text-xl font-medium leading-tight">{drink.name}</h3>
      <p className="mt-2 font-display text-[13px] italic leading-relaxed opacity-85">
        {drink.story}
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
        {drink.ingredients.map((ing) => (
          <li
            key={ing}
            className="font-kalam text-[12px] leading-snug opacity-75"
            style={{ color: drink.ink }}
          >
            · {ing}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-end justify-between">
        <span className="font-kalam text-[10px] uppercase tracking-wider opacity-50">
          receta n°
        </span>
        <span
          className="font-hand text-2xl"
          style={{ color: drink.ink, transform: 'rotate(-3deg)', display: 'inline-block' }}
        >
          {drink.price}
        </span>
      </div>
    </div>
  );
}

function TableDecor({
  type,
  top,
  left,
  rot,
  size = 10,
}: {
  type: 'bean' | 'ring' | 'spoon' | 'clip';
  top: string;
  left: string;
  rot: number;
  size?: number;
}) {
  if (type === 'bean') {
    return (
      <svg
        width={size * 1.4}
        height={size}
        viewBox="0 0 14 10"
        className="decor-bean absolute"
        style={{ top, left, transform: `rotate(${rot}deg)` }}
      >
        <ellipse cx="7" cy="5" rx="6" ry="4" fill="#3c2410" opacity="0.7" />
        <path d="M 2 5 Q 7 3 12 5" stroke="#1e1208" strokeWidth="0.8" fill="none" opacity="0.6" />
      </svg>
    );
  }

  if (type === 'ring') {
    return (
      <div
        className="decor-ring absolute"
        style={{ top, left, transform: `rotate(${rot}deg)` }}
      />
    );
  }

  if (type === 'spoon') {
    return (
      <svg
        width="70"
        height="22"
        viewBox="0 0 70 22"
        className="decor-spoon absolute"
        style={{ top, left, transform: `rotate(${rot}deg)` }}
      >
        <ellipse cx="11" cy="11" rx="10" ry="8" fill="#c8c0b0" opacity="0.5" />
        <ellipse cx="11" cy="9" rx="7" ry="5" fill="#d8d0c0" opacity="0.4" />
        <rect x="20" y="10" width="46" height="2.5" rx="1.2" fill="#b8b0a0" opacity="0.45" />
      </svg>
    );
  }

  // clip / paperclip on a card corner
  return (
    <svg
      width="16"
      height="28"
      viewBox="0 0 16 28"
      className="decor-clip absolute"
      style={{ top, left, transform: `rotate(${rot}deg)` }}
    >
      <path
        d="M 4 0 L 4 20 Q 4 24 8 24 Q 12 24 12 20 L 12 6 Q 12 4 10 4 Q 8 4 8 6 L 8 18"
        stroke="#9a9a9a"
        strokeWidth="1.6"
        fill="none"
        opacity="0.6"
      />
    </svg>
  );
}
