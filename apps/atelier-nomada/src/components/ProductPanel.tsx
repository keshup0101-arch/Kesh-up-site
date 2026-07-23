import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import type { Garment, Variation } from '@/data/collections';
import { useCart } from '@/store/cart';
import { useLang } from '@/store/lang';
import GarmentImage from './GarmentImage';

type Props = {
  garment: Garment | null;
  accent: string;
  accentText: string;
  onClose: () => void;
};

export default function ProductPanel({ garment, accent, accentText, onClose }: Props) {
  const { t, variation, price, collection: locCollection } = useLang();
  const { placeOnBench } = useCart();
  const [variation_, setVariation] = useState<Variation | null>(null);
  const [size, setSize] = useState('');
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    if (garment) {
      setVariation(garment.variations[0]);
      setSize('');
      setPlaced(false);
    }
  }, [garment]);

  const open = !!garment;
  const activeVariation = variation_ ?? garment?.variations[0] ?? null;

  // find localized name/description for this garment
  const localized = garment ? locCollection(findCollectionId(garment.id)) : null;
  const garmentIndex = garment ? findGarmentIndex(garment.id) : -1;
  const isAccessory = garment?.accessory;
  const g = garment;
  const locName = !isAccessory && localized && garmentIndex >= 0 && g
    ? localized.garments[garmentIndex]?.name ?? g.name
    : isAccessory && localized && g
    ? localized.drawerItems[0]?.name ?? g.name
    : g?.name ?? '';
  const locDesc = !isAccessory && localized && garmentIndex >= 0 && g
    ? localized.garments[garmentIndex]?.description ?? g.description
    : isAccessory && localized && g
    ? localized.drawerItems[0]?.description ?? g.description
    : g?.description ?? '';

  const handlePlace = () => {
    if (!garment || !activeVariation || !size) return;
    placeOnBench(garment, activeVariation, size);
    setPlaced(true);
    setTimeout(() => {
      setPlaced(false);
      onClose();
    }, 1100);
  };

  return (
    <AnimatePresence>
      {open && garment && (
        <motion.div
          className="fixed inset-0 z-50 flex items-stretch justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-black/55 backdrop-blur-[3px]" onClick={onClose} data-cursor="default" />

          <motion.aside
            className="relative flex h-full w-full max-w-md flex-col overflow-hidden border-l border-black/40 shadow-2xl sm:max-w-lg"
            style={{ background: 'linear-gradient(180deg,#1c1612,#241a13)' }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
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

            <div
              className="relative flex h-[44%] shrink-0 items-end justify-center overflow-hidden"
              style={{ background: `radial-gradient(ellipse at 50% 90%, ${accent}22, transparent 70%)` }}
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{ background: 'radial-gradient(circle at 50% 30%, rgba(255,240,220,0.12), transparent 60%)' }}
              />
              <motion.div
                key={garment.id}
                className="relative"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <GarmentImage garment={garment} variation={activeVariation ?? garment.variations[0]} maxHeight={340} />
              </motion.div>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-wood-600/40 to-transparent" />
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-8 no-scrollbar">
              <p className="font-sans text-[10px] uppercase tracking-luxe text-wood-300/60">
                {isAccessory ? t.accessory : t.garment}
              </p>
              <h2 className="mt-1 font-display text-4xl font-light text-bone">{locName}</h2>
              <p className="mt-3 font-display text-2xl italic text-wood-200/80">{price(garment.price)}</p>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/70">{locDesc}</p>

              <div className="mt-8">
                <p className="font-sans text-[10px] uppercase tracking-wide-luxe text-wood-300/60">{t.color}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {garment.variations.map((v) => {
                    const active = activeVariation?.name === v.name;
                    return (
                      <button
                        key={v.name}
                        onClick={() => setVariation(v)}
                        data-cursor="grab"
                        className="group relative flex flex-col items-center gap-2"
                        aria-label={variation(v.name)}
                      >
                        <span
                          className="block h-8 w-8 rounded-full ring-1 ring-black/30 transition-transform group-hover:scale-110"
                          style={{
                            background: v.hex,
                            boxShadow: active
                              ? `0 0 0 2px ${accent}, 0 0 0 4px rgba(0,0,0,0.3)`
                              : '0 2px 6px rgba(0,0,0,0.4)',
                          }}
                        />
                        <span
                          className="font-sans text-[10px] tracking-wide transition-opacity"
                          style={{ color: active ? accentText : '#cfc4b0', opacity: active ? 1 : 0.5 }}
                        >
                          {variation(v.name)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8">
                <p className="font-sans text-[10px] uppercase tracking-wide-luxe text-wood-300/60">{t.size}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {garment.sizes.map((s) => {
                    const active = size === s;
                    return (
                      <button
                        key={s}
                        onClick={() => setSize(s)}
                        data-cursor="grab"
                        className="min-w-[44px] rounded-md border px-3 py-2 font-sans text-xs tracking-wide transition-all"
                        style={{
                          borderColor: active ? accent : 'rgba(201,168,127,0.22)',
                          background: active ? `${accent}1a` : 'transparent',
                          color: active ? accentText : '#cfc4b0',
                        }}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="shrink-0 border-t border-wood-800/50 px-8 py-6">
              <motion.button
                onClick={handlePlace}
                disabled={!size || placed}
                data-cursor="grab"
                whileTap={{ scale: 0.97 }}
                className="relative w-full overflow-hidden rounded-full py-4 font-sans text-[11px] uppercase tracking-luxe transition-colors disabled:opacity-50"
                style={{ background: accent, color: accentText }}
              >
                <AnimatePresence mode="wait">
                  {placed ? (
                    <motion.span
                      key="placed"
                      className="flex items-center justify-center gap-2"
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                    >
                      <Check size={14} /> {t.placedOnBench}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="cta"
                      className="block"
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                    >
                      {size ? t.placeOnBench : t.chooseSize}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// helpers to map garment id → collection + index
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
