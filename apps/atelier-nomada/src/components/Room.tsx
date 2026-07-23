import { useRef } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import type { Collection, Garment } from '@/data/collections';
import { useLang } from '@/store/lang';
import GarmentRack from './GarmentRack';
import Drawers from './Drawers';
import RoomAtmosphere from './RoomAtmosphere';

type Props = {
  collection: Collection;
  index: number;
  total: number;
  onOpenGarment: (g: Garment) => void;
  scrollProgress: MotionValue<number>;
};

export default function Room({ collection, index, total, onOpenGarment, scrollProgress }: Props) {
  const { collection: loc } = useLang();
  const { wall, floor, accent, accentText } = collection;
  const localized = loc(collection.id);
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax: background moves at 0.4x relative to foreground.
  // Each room maps its slice of the global scroll progress to a local offset.
  const roomStart = index / total;
  const roomEnd = (index + 1) / total;
  const parallax = useTransform(
    scrollProgress,
    [roomStart, roomEnd],
    ['-6%', '6%'],
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex h-full w-full shrink-0 snap-center flex-col overflow-hidden sm:snap-start"
      style={{ background: wall }}
    >
      {/* atmospheric background layers (texture, light, vignette, particles) */}
      <RoomAtmosphere collection={collection} parallax={parallax} />

      {/* floor gradient — purely atmospheric, the pedestal line lives in the rack */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[22%]"
        style={{
          background: `linear-gradient(180deg, ${floor} 0%, ${collection.wallEdge} 100%)`,
          boxShadow: 'inset 0 14px 30px -10px rgba(0,0,0,0.5)',
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-[22%] wood-grain opacity-25" />

      {/* ambient poem — side band, 10% opacity, never crosses garment zone */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-0 flex w-[14%] items-center justify-center px-4">
        <p
          className="font-display text-sm italic leading-loose"
          style={{
            color: accentText,
            opacity: 0.1,
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
          }}
        >
          {localized.poem}
        </p>
      </div>

      <div className="relative z-10 flex h-full flex-col px-8 pb-8 pt-8 sm:px-16">
        <div className="flex shrink-0 flex-col items-center text-center">
          <p className="font-sans text-[10px] uppercase tracking-luxe" style={{ color: accent }}>
            {localized.tagline}
          </p>
          <h2 className="mt-2 font-display text-5xl font-light text-bone sm:text-6xl">
            {localized.name}
          </h2>
        </div>

        {/* rack — vertically centered; hanger sits above garment, shadow below. */}
        <div className="flex flex-1 items-center justify-center pb-12">
          <GarmentRack collection={collection} onOpenGarment={onOpenGarment} />
        </div>

        <div className="flex shrink-0 justify-center">
          <Drawers collection={collection} onOpenGarment={onOpenGarment} />
        </div>

        <div className="mt-6 shrink-0 self-end font-sans text-[10px] tracking-wide-luxe text-bone/40">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      </div>

      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-16 w-16 -translate-x-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${accent}55, ${accent}00 70%)`,
          filter: 'blur(6px)',
        }}
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </section>
  );
}
