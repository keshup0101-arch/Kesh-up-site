import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Collection, Garment } from '@/data/collections';
import { useLang } from '@/store/lang';
import GarmentImage from './GarmentImage';

type Props = {
  collection: Collection;
  onOpenGarment: (g: Garment) => void;
};

const GAP = 32;
const CARD_WIDTH = 220;
const HANGER_BAR_WIDTH = 72;
const HANGER_HOOK_HEIGHT = 14;
const HANGER_BAR_THICKNESS = 2;
const GARMENT_MAX_HEIGHT = 380;
const SHADOW_HEIGHT = 24;

// Scrim intensity: how much darker the backdrop panel is behind garments.
// Desert (light wall) needs a stronger scrim; dark rooms need less.
const SCRIM_BY_ROOM: Record<string, string> = {
  refugio: 'rgba(0,0,0,0.20)',
  'nomada-urbano': 'rgba(0,0,0,0.22)',
  desierto: 'rgba(60,30,10,0.18)',
};

// Warm outline drop-shadow per room — separates light garments from light bg.
const OUTLINE_BY_ROOM: Record<string, string> = {
  refugio: 'drop-shadow(0 0 10px rgba(30,15,5,0.45))',
  'nomada-urbano': 'drop-shadow(0 0 10px rgba(10,10,15,0.5))',
  desierto: 'drop-shadow(0 0 12px rgba(50,25,10,0.4))',
};

export default function GarmentRack({ collection, onOpenGarment }: Props) {
  const { collection: loc, price } = useLang();
  const localized = loc(collection.id);

  return (
    <div className="flex w-full flex-col items-center">
      <div
        className="no-scrollbar flex w-full items-end justify-center overflow-x-auto"
        style={{ gap: GAP, scrollSnapType: 'x mandatory' }}
      >
        {collection.garments.map((g, i) => (
          <GarmentCard
            key={g.id}
            garment={g}
            index={i}
            collectionId={collection.id}
            accent={collection.accent}
            name={localized.garments[i]?.name ?? g.name}
            priceLabel={price(g.price)}
            onOpen={() => onOpenGarment(g)}
          />
        ))}
      </div>
    </div>
  );
}

function Hanger() {
  // SVG hanger: a small arc hook at top center, then a horizontal golden bar.
  // The bar's bottom edge is at y = HANGER_HOOK_HEIGHT + HANGER_BAR_THICKNESS.
  // The garment image starts immediately below — zero gap.
  return (
    <svg
      width={HANGER_BAR_WIDTH + 8}
      height={HANGER_HOOK_HEIGHT + HANGER_BAR_THICKNESS}
      viewBox={`0 0 ${HANGER_BAR_WIDTH + 8} ${HANGER_HOOK_HEIGHT + HANGER_BAR_THICKNESS}`}
      fill="none"
      className="block"
      style={{ overflow: 'visible' }}
    >
      {/* hook — arc from bar center going up and curling */}
      <path
        d={`M${(HANGER_BAR_WIDTH + 8) / 2} ${HANGER_HOOK_HEIGHT + HANGER_BAR_THICKNESS}
            C${(HANGER_BAR_WIDTH + 8) / 2} ${HANGER_HOOK_HEIGHT - 4},
             ${(HANGER_BAR_WIDTH + 8) / 2 - 5} ${HANGER_HOOK_HEIGHT - 8},
             ${(HANGER_BAR_WIDTH + 8) / 2} ${HANGER_HOOK_HEIGHT - 8}
            C${(HANGER_BAR_WIDTH + 8) / 2 + 5} ${HANGER_HOOK_HEIGHT - 8},
             ${(HANGER_BAR_WIDTH + 8) / 2} ${HANGER_HOOK_HEIGHT - 4},
             ${(HANGER_BAR_WIDTH + 8) / 2} ${HANGER_HOOK_HEIGHT}`}
        stroke="#c9a876"
        strokeWidth={1.5}
        strokeLinecap="round"
        fill="none"
      />
      {/* horizontal bar */}
      <rect
        x={4}
        y={HANGER_HOOK_HEIGHT}
        width={HANGER_BAR_WIDTH}
        height={HANGER_BAR_THICKNESS}
        rx={1}
        fill="#c9a876"
      />
    </svg>
  );
}

function GarmentCard({
  garment,
  index,
  collectionId,
  accent,
  name,
  priceLabel,
  onOpen,
}: {
  garment: Garment;
  index: number;
  collectionId: string;
  accent: string;
  name: string;
  priceLabel: string;
  onOpen: () => void;
}) {
  const [hover, setHover] = useState(false);
  const variation = garment.variations[0];
  const scrimColor = SCRIM_BY_ROOM[collectionId] ?? 'rgba(0,0,0,0.2)';
  const outlineFilter = OUTLINE_BY_ROOM[collectionId] ?? 'drop-shadow(0 0 10px rgba(0,0,0,0.4))';

  return (
    <motion.button
      data-cursor="grab"
      onClick={onOpen}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group flex shrink-0 snap-start flex-col items-center"
      style={{ width: CARD_WIDTH }}
    >
      {/* ── HANGER ──
          Visible golden hanger: hook arc + horizontal bar.
          z-30 ensures it's never hidden behind the garment image. */}
      <div className="relative z-30" style={{ marginBottom: 0 }}>
        <Hanger />
      </div>

      {/* ── CONTRAST SCRIM ──
          A soft vertical oval behind the garment, slightly darker than
          the wall. Extends wider than the garment silhouette to create
          depth without looking like a box. z-0 so it sits behind the
          garment (z-10) but above the room background. */}
      <div
        className="pointer-events-none absolute z-0"
        style={{
          top: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '92%',
          height: GARMENT_MAX_HEIGHT + 8,
          borderRadius: '50% / 12%',
          background: `radial-gradient(ellipse 60% 70% at 50% 45%, ${scrimColor} 0%, transparent 75%)`,
          filter: 'blur(14px)',
        }}
      />

      {/* ── GARMENT ──
          Hangs directly below the hanger bar — zero gap. The warm
          drop-shadow acts as a subtle outline on the PNG's alpha contour,
          separating light garments from light backgrounds. */}
      <motion.div
        className="relative z-10 flex items-start justify-center"
        style={{ marginTop: 0, height: GARMENT_MAX_HEIGHT }}
        animate={{
          y: hover ? -4 : 0,
          filter: hover
            ? `${outlineFilter} brightness(1.06)`
            : outlineFilter,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div
          className="animate-sway origin-top"
          style={{ animationDelay: `${index * 0.5}s` }}
        >
          <GarmentImage
            garment={garment}
            variation={variation}
            maxHeight={GARMENT_MAX_HEIGHT}
          />
        </div>
      </motion.div>

      {/* ── CONTACT SHADOW ──
          Radial gradient ellipse directly below the garment's lowest
          point — zero gap (marginTop: 0). Width ~70% of card, height 24px.
          z-10 same as garment so it's never hidden. */}
      <div
        className="pointer-events-none z-10"
        style={{
          width: '70%',
          height: SHADOW_HEIGHT,
          marginTop: 0,
          background:
            'radial-gradient(ellipse 50% 50% at 50% 0%, rgba(0,0,0,0.35) 0%, transparent 70%)',
        }}
      />

      {/* label block */}
      <div className="mt-5 flex flex-col items-center text-center">
        <span className="font-display text-base italic text-bone/90">{name}</span>
        <span className="mt-2 font-sans text-xs tracking-wide-luxe" style={{ color: accent }}>
          {priceLabel}
        </span>
      </div>
    </motion.button>
  );
}
