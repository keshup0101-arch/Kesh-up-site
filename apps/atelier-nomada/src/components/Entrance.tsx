import { motion } from 'framer-motion';
import { useLang } from '@/store/lang';

type Props = {
  onEnter: () => void;
};

export default function Entrance({ onEnter }: Props) {
  const { t, entrancePoem } = useLang();

  return (
    <motion.div
      className="relative h-full w-full overflow-hidden bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* warm ambient light behind doors */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 60%, rgba(201,168,127,0.18), transparent 55%)',
        }}
      />

      {/* floor line */}
      <div className="absolute bottom-0 left-0 right-0 h-[22%] bg-gradient-to-t from-black/60 to-transparent" />

      {/* brand mark */}
      <div className="absolute left-1/2 top-[12%] -translate-x-1/2 text-center">
        <p className="font-sans text-[10px] uppercase tracking-luxe text-wood-300/70">
          {t.atelier}
        </p>
        <h1 className="font-display text-5xl font-light text-bone sm:text-7xl">
          {t.nomada}
        </h1>
      </div>

      {/* doors — fill the full viewport so no background leaks through.
           Each leaf owns its own handle + label, positioned relative to
           the door's own width, never shared at the center seam. */}
      <div className="absolute inset-0 flex">
        <DoorLeaf side="left" label={t.enter} onEnter={onEnter} />
        <DoorLeaf side="right" label={t.enter} onEnter={onEnter} />
      </div>

      {/* poem */}
      <motion.p
        className="absolute bottom-[10%] left-1/2 w-[80%] max-w-md -translate-x-1/2 text-center font-display text-lg italic leading-relaxed text-wood-200/80"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        {entrancePoem}
      </motion.p>

      <motion.button
        onClick={onEnter}
        data-cursor="open"
        className="absolute bottom-[5%] left-1/2 -translate-x-1/2 font-sans text-[10px] uppercase tracking-luxe text-wood-300/60 transition-colors hover:text-bone"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        {t.pushDoors}
      </motion.button>
    </motion.div>
  );
}

function DoorLeaf({ side, label, onEnter }: { side: 'left' | 'right'; label: string; onEnter: () => void }) {
  const isLeft = side === 'left';
  return (
    <motion.button
      onClick={onEnter}
      data-cursor="open"
      className="group relative h-full w-1/2 overflow-hidden"
      style={{ transformOrigin: isLeft ? 'left center' : 'right center' }}
      initial={{ rotateY: 0 }}
      whileHover={{ rotateY: isLeft ? -18 : 18 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* wood panel — fills the entire half of the viewport */}
      <div
        className="absolute inset-0 wood-grain"
        style={{
          background: 'linear-gradient(180deg, #4a3320 0%, #3a2818 50%, #2c1d11 100%)',
        }}
      />
      <div className="absolute inset-0 wood-grain opacity-70" />

      {/* panel insets — architectural detail, inset from edges */}
      <div className="absolute inset-6 border border-wood-800/60 sm:inset-10" />
      <div className="absolute inset-12 border border-wood-800/40 sm:inset-16" />

      {/* vertical grain accent on the outer edge */}
      <div
        className="absolute inset-y-8 w-px opacity-30"
        style={{
          [isLeft ? 'left' : 'right']: '20px',
          background: 'linear-gradient(180deg, transparent, rgba(255,220,180,0.4), transparent)',
        }}
      />

      {/* inner edge light (the room glowing through the seam) */}
      <div
        className="absolute inset-y-0 w-6"
        style={{
          [isLeft ? 'right' : 'left']: 0,
          background: isLeft
            ? 'linear-gradient(90deg, transparent, rgba(201,168,127,0.25))'
            : 'linear-gradient(270deg, transparent, rgba(201,168,127,0.25))',
        }}
      />

      {/* handle — belongs to THIS door, offset from the inner edge
          (not at the shared center seam). The offset uses clamp() so it
          scales proportionally: 16px on narrow screens, 28px on wide. */}
      <div
        className="absolute top-1/2 z-20 h-7 w-2 -translate-y-1/2 rounded-full bg-gradient-to-b from-wood-200 to-wood-500 shadow-md"
        style={{ [isLeft ? 'right' : 'left']: 'clamp(16px, 2.5vw, 28px)' }}
      />

      {/* label — centered within THIS door's own width (left:50% of the
          half-width door = 25% of viewport), well clear of the handle.
          The handle sits at 24px from the inner edge; the label sits at
          the door's center — minimum ~40px separation on any screen. */}
      <span
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-2xl italic text-wood-200/30 transition-opacity group-hover:text-wood-200/60"
        style={{ writingMode: 'vertical-rl' }}
      >
        {label}
      </span>
    </motion.button>
  );
}
