import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Armchair } from 'lucide-react';
import { useCart } from '@/store/cart';
import { useLang } from '@/store/lang';
import GarmentImage from './GarmentImage';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function Bench({ open, onClose }: Props) {
  const { t, price, variation, collection: locCollection } = useLang();
  const { items, removeFromBench, clearBench } = useCart();
  const [stage, setStage] = useState<'bench' | 'done'>('bench');

  const total = items.reduce((s, i) => s + i.garment.price, 0);

  const finish = () => {
    setStage('done');
    setTimeout(() => {
      clearBench();
      setStage('bench');
      onClose();
    }, 2600);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[3px]" onClick={onClose} />

          <motion.div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-wood-700/50 shadow-2xl"
            style={{ background: 'linear-gradient(180deg,#2a1d12,#1a120c)' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              onClick={onClose}
              data-cursor="default"
              className="absolute right-6 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-wood-700/50 text-wood-200/70 transition-colors hover:border-wood-300 hover:text-bone"
              aria-label="Cerrar"
            >
              <X size={16} />
            </button>

            <div className="px-8 pt-8 pb-6">
              <p className="font-sans text-[10px] uppercase tracking-luxe text-wood-300/60">
                {t.bench}
              </p>
              <h2 className="mt-1 font-display text-4xl font-light text-bone">
                {items.length > 0 ? t.benchTitle : t.benchEmpty}
              </h2>
              <p className="mt-2 max-w-md font-display text-base italic text-wood-200/70">
                {items.length > 0 ? t.benchHint : t.benchEmptyHint}
              </p>
            </div>

            <div className="mx-8 mb-6">
              <div
                className="relative min-h-[180px] overflow-hidden rounded-md border border-wood-800/60 p-6"
                style={{ background: 'linear-gradient(180deg,#5e4126,#3a2818)' }}
              >
                <div className="absolute inset-0 wood-grain opacity-60" />
                <div className="absolute -bottom-3 left-8 h-3 w-2 bg-wood-900" />
                <div className="absolute -bottom-3 right-8 h-3 w-2 bg-wood-900" />

                <AnimatePresence mode="popLayout">
                  {stage === 'bench' && items.length === 0 && (
                    <motion.div
                      key="empty"
                      className="flex h-[140px] items-center justify-center"
                      exit={{ opacity: 0 }}
                    >
                      <span className="font-display text-base italic text-wood-200/40">
                        {t.benchEmptyMark}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div layout className="relative z-10 flex flex-wrap items-end justify-center" style={{ gap: 24 }}>
                  <AnimatePresence mode="popLayout">
                    {stage === 'bench' &&
                      items.map((it) => {
                        const loc = locCollection(findCollectionId(it.garment.id));
                        const idx = findGarmentIndex(it.garment.id);
                        const isAcc = it.garment.accessory;
                        const name = !isAcc && idx >= 0
                          ? loc.garments[idx]?.name ?? it.garment.name
                          : isAcc
                          ? loc.drawerItems[0]?.name ?? it.garment.name
                          : it.garment.name;
                        return (
                          <motion.div
                            key={it.key}
                            layout
                            initial={{ opacity: 0, y: -20, rotate: -3 }}
                            animate={{ opacity: 1, y: 0, rotate: 0 }}
                            exit={{ opacity: 0, y: -10, scale: 0.9 }}
                            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            className="flex w-[96px] flex-col items-center"
                          >
                            <GarmentImage garment={it.garment} variation={it.variation} maxHeight={120} animate={false} />
                            <span className="mt-4 font-display text-[11px] italic text-bone/80">{name}</span>
                            <span className="font-sans text-[9px] tracking-wide text-wood-200/60">
                              {variation(it.variation.name)} · {it.size}
                            </span>
                            <button
                              onClick={() => removeFromBench(it.key)}
                              data-cursor="default"
                              className="mt-2 font-sans text-[9px] uppercase tracking-wide-luxe text-wood-300/50 hover:text-bone"
                            >
                              {t.remove}
                            </button>
                          </motion.div>
                        );
                      })}
                  </AnimatePresence>
                </motion.div>

                <AnimatePresence>
                  {stage === 'done' && (
                    <motion.div
                      className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center"
                      style={{ background: 'rgba(26,18,12,0.92)' }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.div
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-wood-300 text-wood-200"
                      >
                        <Check size={20} />
                      </motion.div>
                      <p className="mt-3 font-display text-2xl italic text-bone">{t.benchDone}</p>
                      <p className="mt-1 font-sans text-[10px] uppercase tracking-luxe text-wood-300/60">
                        {t.benchThanks}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-wood-800/40 px-8 py-6">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-wide-luxe text-wood-300/50">{t.total}</p>
                <p className="font-display text-3xl italic text-bone">{price(total)}</p>
              </div>
              <motion.button
                onClick={finish}
                disabled={items.length === 0 || stage === 'done'}
                data-cursor="grab"
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 rounded-full bg-wood-200 px-7 py-3.5 font-sans text-[11px] uppercase tracking-luxe text-wood-900 transition-opacity disabled:opacity-40"
              >
                <Armchair size={14} /> {t.finishVisit}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { COLLECTIONS } from '@/data/collections';

function findCollectionId(garmentId: string): string {
  for (const c of COLLECTIONS) {
    if (c.garments.some((g) => g.id === garmentId) || c.drawerItems.some((g) => g.id === garmentId)) {
      return c.id;
    }
  }
  return COLLECTIONS[0].id;
}

function findGarmentIndex(garmentId: string): number {
  for (const c of COLLECTIONS) {
    const idx = c.garments.findIndex((g) => g.id === garmentId);
    if (idx >= 0) return idx;
  }
  return -1;
}
