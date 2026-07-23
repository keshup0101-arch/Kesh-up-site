import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Collection, Garment } from '@/data/collections';
import { useLang } from '@/store/lang';
import GarmentImage from './GarmentImage';

type Props = {
  collection: Collection;
  onOpenGarment: (g: Garment) => void;
};

export default function Drawers({ collection, onOpenGarment }: Props) {
  const { t, collection: loc, price } = useLang();
  const localized = loc(collection.id);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="relative">
      <div
        className="absolute -inset-x-8 -inset-y-6 -z-10 rounded-3xl"
        style={{
          background: `linear-gradient(180deg, ${collection.wallEdge}cc, ${collection.wallEdge}88)`,
          boxShadow: '0 10px 40px -12px rgba(0,0,0,0.6)',
        }}
      />

      <p className="mb-4 font-sans text-[10px] uppercase tracking-luxe" style={{ color: collection.accent }}>
        {t.drawers}
      </p>

      <div className="flex flex-col" style={{ gap: 24 }}>
        {collection.drawerItems.map((item, i) => (
          <DrawerRow
            key={item.id}
            item={item}
            collectionName={localized.name}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            onOpenGarment={onOpenGarment}
            accent={collection.accent}
            wallEdge={collection.wallEdge}
            drawerLabel={t.drawerN}
            name={localized.drawerItems[i]?.name ?? item.name}
            priceLabel={price(item.price)}
            cta={t.touchToLook}
          />
        ))}
      </div>
    </div>
  );
}

function DrawerRow({
  item,
  collectionName,
  index,
  open,
  onToggle,
  onOpenGarment,
  accent,
  wallEdge,
  drawerLabel,
  name,
  priceLabel,
  cta,
}: {
  item: Garment;
  collectionName: string;
  index: number;
  open: boolean;
  onToggle: () => void;
  onOpenGarment: (g: Garment) => void;
  accent: string;
  wallEdge: string;
  drawerLabel: string;
  name: string;
  priceLabel: string;
  cta: string;
}) {
  return (
    <div className="relative w-[280px]">
      <span className="mb-2 block font-sans text-[9px] uppercase tracking-luxe text-wood-400/50">
        {drawerLabel} {String(index + 1).padStart(2, '0')} · {collectionName}
      </span>

      <div
        className="relative overflow-hidden rounded-md border border-wood-800/60"
        style={{ background: 'linear-gradient(180deg,#3a2818,#241710)' }}
      >
        <div className="absolute inset-0 wood-grain opacity-50" />

        <AnimatePresence>
          {!open && (
            <motion.div
              className="relative flex h-14 items-center justify-center"
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <button
                onClick={onToggle}
                data-cursor="open"
                className="h-1.5 w-12 rounded-full bg-gradient-to-b from-wood-200 to-wood-500 shadow"
                aria-label={`${drawerLabel} ${index + 1}`}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <motion.div
              className="relative z-10"
              style={{ background: `linear-gradient(180deg, ${wallEdge}, #1a120c)` }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                onClick={() => onOpenGarment(item)}
                data-cursor="grab"
                className="flex w-full flex-col items-center text-center"
                style={{ padding: 24 }}
              >
                <div className="flex h-20 w-16 items-center justify-center">
                  <GarmentImage garment={item} variation={item.variations[0]} maxHeight={80} animate={false} />
                </div>
                <span className="mt-3 font-display text-base italic text-bone">{name}</span>
                <span className="mt-1 font-sans text-xs tracking-wide-luxe" style={{ color: accent }}>
                  {priceLabel}
                </span>
                <span className="mt-3 font-sans text-[9px] uppercase tracking-wide-luxe" style={{ color: accent, opacity: 0.7 }}>
                  {cta}
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
