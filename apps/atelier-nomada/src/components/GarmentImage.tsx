import { motion, AnimatePresence } from 'framer-motion';
import type { Garment, Variation } from '@/data/collections';

type Props = {
  garment: Garment;
  variation: Variation;
  maxHeight?: number;
  maxWidth?: number | string;
  className?: string;
  animate?: boolean;
};

/**
 * A single garment image from a transparent PNG.
 * Renders at natural aspect ratio, capped by maxHeight, bottom-aligned
 * so all garments share one floor baseline regardless of their length.
 */
export default function GarmentImage({
  garment,
  variation,
  maxHeight = 380,
  maxWidth,
  className = '',
  animate = true,
}: Props) {
  return (
    <AnimatePresence mode="wait">
      <motion.img
        key={variation.img}
        src={variation.img}
        alt={`${garment.name} — ${variation.name}`}
        loading="lazy"
        draggable={false}
        className={`block select-none ${className}`}
        style={{
          height: 'auto',
          maxHeight,
          maxWidth: maxWidth ?? '100%',
          width: 'auto',
          objectFit: 'contain',
        }}
        initial={animate ? { opacity: 0, y: 8 } : false}
        animate={{ opacity: 1, y: 0 }}
        exit={animate ? { opacity: 0, y: -8 } : undefined}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
    </AnimatePresence>
  );
}
