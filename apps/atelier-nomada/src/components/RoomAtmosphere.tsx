import { motion, type MotionValue } from 'framer-motion';
import { useMemo } from 'react';
import type { Collection } from '@/data/collections';

type Props = {
  collection: Collection;
  parallax: MotionValue<string>;
};

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const TEXTURE_TYPE: Record<string, string> = {
  refugio: 'wood',
  'nomada-urbano': 'concrete',
  desierto: 'sand',
};

const SHAFTS: Record<string, { x: string; w: string; color: string }[]> = {
  refugio: [{ x: '18%', w: '38%', color: 'rgba(220,180,120,0.12)' }],
  'nomada-urbano': [{ x: '72%', w: '32%', color: 'rgba(150,180,220,0.10)' }],
  desierto: [{ x: '28%', w: '48%', color: 'rgba(255,220,160,0.14)' }],
};

const VIGNETTE: Record<string, string> = {
  refugio:
    'radial-gradient(ellipse 100% 80% at 50% 40%, transparent 35%, rgba(40,20,10,0.45) 100%)',
  'nomada-urbano':
    'radial-gradient(ellipse 100% 80% at 50% 40%, transparent 35%, rgba(8,10,16,0.5) 100%)',
  desierto:
    'radial-gradient(ellipse 100% 80% at 50% 40%, transparent 35%, rgba(120,60,20,0.35) 100%)',
};

const PARTICLES: Record<string, { count: number; color: string }> = {
  refugio: { count: 12, color: 'rgba(220,180,120,0.15)' },
  'nomada-urbano': { count: 10, color: 'rgba(180,200,230,0.12)' },
  desierto: { count: 14, color: 'rgba(255,220,160,0.18)' },
};

function RoomTexture({ type }: { type: string }) {
  if (type === 'wood') {
    return (
      <div className="absolute inset-0 flex">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className="flex-1 wood-grain"
            style={{
              opacity: 0.12 + (i % 3) * 0.03,
              borderRight: i < 6 ? '1px solid rgba(0,0,0,0.08)' : 'none',
              filter: i % 2 === 0 ? 'brightness(0.95)' : 'brightness(1.03)',
            }}
          />
        ))}
      </div>
    );
  }
  if (type === 'concrete') {
    return (
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 30% 20% at 25% 30%, rgba(255,255,255,0.03), transparent),
            radial-gradient(ellipse 25% 15% at 70% 60%, rgba(0,0,0,0.06), transparent),
            radial-gradient(ellipse 20% 25% at 50% 80%, rgba(255,255,255,0.02), transparent),
            radial-gradient(ellipse 15% 10% at 85% 20%, rgba(0,0,0,0.04), transparent)
          `,
        }}
      />
    );
  }
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `
          radial-gradient(ellipse 60% 50% at 50% 20%, rgba(255,235,180,0.15), transparent 70%),
          radial-gradient(ellipse 80% 60% at 50% 100%, rgba(160,100,40,0.12), transparent 60%)
        `,
      }}
    />
  );
}

function seededEmbers(seed: number, count: number) {
  const rand = seededRandom(seed);
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: 4 + rand() * 32,
    size: 2 + rand() * 2.5,
    duration: 6 + rand() * 6,
    delay: rand() * 6,
    drift: (rand() - 0.5) * 30,
  }));
}

function seededGlints(seed: number, count: number) {
  const rand = seededRandom(seed);
  return Array.from({ length: count }).map((_, i) => ({
    id: i,
    y: 10 + rand() * 70,
    duration: 5 + rand() * 5,
    delay: rand() * 6,
    reverse: rand() > 0.5,
  }));
}

function RoomEffects({ id }: { id: string }) {
  if (id === 'refugio') {
    const embers = useMemo(() => seededEmbers(11, 9), []);
    return (
      <>
        <div
          className="fireplace-glow pointer-events-none absolute bottom-0 left-0"
          style={{
            width: '40%',
            height: '50%',
            background:
              'radial-gradient(ellipse at 20% 100%, rgba(200,120,50,0.12), transparent 70%)',
            filter: 'blur(30px)',
          }}
        />
        {/* rising embers from the fireplace corner */}
        {embers.map((e) => (
          <div
            key={e.id}
            className="ember pointer-events-none absolute rounded-full"
            style={{
              left: `${e.x}%`,
              bottom: '4%',
              width: e.size,
              height: e.size,
              background: 'radial-gradient(circle, rgba(255,170,90,0.9), rgba(200,90,30,0))',
              boxShadow: '0 0 6px 1px rgba(255,140,60,0.5)',
              animationDuration: `${e.duration}s`,
              animationDelay: `${e.delay}s`,
              // @ts-expect-error custom property for keyframe drift
              '--ember-drift': `${e.drift}px`,
            }}
          />
        ))}
        {/* faint drifting smoke haze above the hearth */}
        <div
          className="smoke-drift pointer-events-none absolute bottom-[10%] left-0"
          style={{
            width: '46%',
            height: '55%',
            background: 'radial-gradient(ellipse at 30% 100%, rgba(90,70,60,0.10), transparent 70%)',
            filter: 'blur(24px)',
          }}
        />
      </>
    );
  }
  if (id === 'nomada-urbano') {
    const glints = useMemo(() => seededGlints(23, 5), []);
    return (
      <>
        <div
          className="neon-line pointer-events-none absolute top-0"
          style={{
            left: '30%',
            width: '2px',
            height: '100%',
            background:
              'linear-gradient(180deg, transparent, rgba(80,140,220,0.15) 30%, rgba(80,140,220,0.15) 70%, transparent)',
            filter: 'blur(3px)',
          }}
        />
        <div
          className="neon-line pointer-events-none absolute top-0"
          style={{
            left: '68%',
            width: '2px',
            height: '100%',
            background:
              'linear-gradient(180deg, transparent, rgba(200,80,160,0.12) 30%, rgba(200,80,160,0.12) 70%, transparent)',
            filter: 'blur(3px)',
            animationDuration: '8s',
            animationDelay: '2s',
          }}
        />
        {/* slow drifting fog bank across the floor */}
        <div
          className="fog-drift pointer-events-none absolute bottom-0 left-0 right-0"
          style={{
            height: '30%',
            background: 'linear-gradient(180deg, transparent, rgba(140,160,190,0.08) 60%, rgba(140,160,190,0.05))',
            filter: 'blur(18px)',
          }}
        />
        {/* passing light glints, like reflections sweeping a window */}
        {glints.map((g) => (
          <div
            key={g.id}
            className="light-glint pointer-events-none absolute"
            style={{
              top: `${g.y}%`,
              left: 0,
              width: '160%',
              height: '1px',
              background:
                'linear-gradient(90deg, transparent, rgba(180,200,230,0.18) 45%, rgba(180,200,230,0.3) 50%, rgba(180,200,230,0.18) 55%, transparent)',
              filter: 'blur(2px)',
              animationDuration: `${g.duration}s`,
              animationDelay: `${g.delay}s`,
              animationDirection: g.reverse ? 'reverse' : 'normal',
            }}
          />
        ))}
      </>
    );
  }
  const dunes = useMemo(() => seededGlints(37, 4), []);
  return (
    <>
      <div
        className="pointer-events-none absolute top-0 left-0 right-0"
        style={{
          height: '35%',
          background:
            'radial-gradient(ellipse 50% 100% at 50% 0%, rgba(255,230,170,0.18), transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
      <div
        className="heat-shimmer pointer-events-none absolute bottom-0 left-0 right-0"
        style={{
          height: '40%',
          background:
            'linear-gradient(180deg, transparent, rgba(200,130,50,0.08) 50%, rgba(200,130,50,0.06) 100%)',
          filter: 'blur(15px)',
        }}
      />
      {/* fine drifting sand haze, layered at different heights */}
      {dunes.map((d) => (
        <div
          key={d.id}
          className="sand-drift pointer-events-none absolute left-0 right-0"
          style={{
            top: `${d.y}%`,
            height: '10%',
            background:
              'linear-gradient(90deg, transparent, rgba(255,220,170,0.06) 40%, rgba(255,220,170,0.08) 60%, transparent)',
            filter: 'blur(10px)',
            animationDuration: `${d.duration + 4}s`,
            animationDelay: `${d.delay}s`,
            animationDirection: d.reverse ? 'reverse' : 'normal',
          }}
        />
      ))}
    </>
  );
}

export default function RoomAtmosphere({ collection, parallax }: Props) {
  const { id, wallEdge, garments } = collection;
  const textureType = TEXTURE_TYPE[id] ?? 'concrete';
  const shafts = SHAFTS[id] ?? [];
  const vignette = VIGNETTE[id] ?? 'rgba(0,0,0,0.3)';
  const particleConfig = PARTICLES[id] ?? { count: 10, color: 'rgba(255,255,255,0.1)' };

  const particles = useMemo(() => {
    const rand = seededRandom(id.charCodeAt(0) * 137 + id.length * 31);
    return Array.from({ length: particleConfig.count }).map((_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      size: 1 + rand() * 1.5,
      duration: 8 + rand() * 8,
      delay: rand() * 5,
    }));
  }, [id, particleConfig.count]);

  return (
    <>
      {/* parallax background — texture, light shafts, room-specific effects */}
      <motion.div className="absolute inset-0 z-0" style={{ x: parallax }}>
        <RoomTexture type={textureType} />
        {shafts.map((s, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: s.x,
              top: '-5%',
              width: s.w,
              height: '85%',
              background: `radial-gradient(ellipse 50% 100% at 50% 0%, ${s.color}, transparent 70%)`,
              filter: 'blur(60px)',
            }}
          />
        ))}
        <RoomEffects id={id} />
      </motion.div>

      {/* per-zone luminosity — stays aligned with garments (no parallax) */}
      <div className="pointer-events-none absolute inset-0 z-0 flex justify-center">
        <div
          className="flex h-full"
          style={{ gap: '32px', width: `${garments.length * 252}px`, maxWidth: '100%' }}
        >
          {garments.map((g) => (
            <div
              key={g.id}
              className="flex-1"
              style={{
                background: `radial-gradient(ellipse 55% 60% at 50% 50%, ${wallEdge}44 0%, transparent 70%)`,
                filter: 'blur(20px)',
              }}
            />
          ))}
        </div>
      </div>

      {/* dynamic vignette — screen-space, no parallax */}
      <div className="pointer-events-none absolute inset-0 z-0" style={{ background: vignette }} />

      {/* ambient dust particles */}
      <div className="pointer-events-none absolute inset-0 z-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="dust-mote absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: particleConfig.color,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
