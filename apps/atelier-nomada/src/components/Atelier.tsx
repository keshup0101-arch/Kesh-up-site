import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, type MotionValue } from 'framer-motion';
import { ChevronLeft, ChevronRight, Volume2, VolumeX, Armchair } from 'lucide-react';
import { COLLECTIONS, type Garment } from '@/data/collections';
import { useLang } from '@/store/lang';
import Room from './Room';
import ProductPanel from './ProductPanel';
import Bench from './Bench';
import { useCart } from '@/store/cart';

export default function Atelier() {
  const { t, collection: locCollection } = useLang();
  const [active, setActive] = useState(0);
  const [garment, setGarment] = useState<Garment | null>(null);
  const [benchOpen, setBenchOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const { count } = useCart();
  const { scrollYProgress } = useScroll({ container: scrollRef });

  const total = COLLECTIONS.length;
  const collection = COLLECTIONS[active];

  const goTo = useCallback(
    (i: number) => {
      const clamped = Math.max(0, Math.min(total - 1, i));
      const el = scrollRef.current;
      if (!el) return;
      const child = el.children[clamped] as HTMLElement | undefined;
      child?.scrollIntoView({ behavior: 'smooth' });
      setActive(clamped);
    },
    [total],
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const horizontal = el.clientWidth > el.clientHeight;
        const pos = horizontal ? el.scrollLeft : el.scrollTop;
        const span = horizontal ? el.clientWidth : el.clientHeight;
        const i = Math.round(pos / span);
        if (i !== active && i >= 0 && i < total) setActive(i);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      el.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [active, total]);

  useEffect(() => {
    if (muted) {
      audioRef.current?.suspend?.();
      return;
    }
    let ctx = audioRef.current;
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
      audioRef.current = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.04;
      master.connect(ctx.destination);

      const freqs = [110, 164.81, 220];
      freqs.forEach((f, i) => {
        const osc = ctx!.createOscillator();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;
        const g = ctx!.createGain();
        g.gain.value = i === 0 ? 0.5 : 0.18;
        const lfo = ctx!.createOscillator();
        lfo.frequency.value = 0.06 + i * 0.03;
        const lfoGain = ctx!.createGain();
        lfoGain.gain.value = 0.06;
        lfo.connect(lfoGain).connect(g.gain);
        osc.connect(g).connect(master);
        osc.start();
        lfo.start();
      });
    }
    ctx.resume?.();
  }, [muted]);

  const accent = collection.accent;
  const accentText = collection.accentText;

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink">
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-6 sm:px-8">
        <div className="pointer-events-auto">
          <p className="font-sans text-[9px] uppercase tracking-luxe text-wood-300/60">{t.atelier}</p>
          <p className="font-display text-lg italic text-bone/90 -mt-1">{t.nomada}</p>
        </div>
        {/* right cluster — leave room for the global language selector
            which is rendered at right-6 top-6 in App.tsx */}
        <div className="pointer-events-auto flex items-center gap-3 sm:mr-20">
          <button
            onClick={() => setMuted((m) => !m)}
            data-cursor="default"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-wood-700/40 text-wood-200/70 transition-colors hover:border-wood-300 hover:text-bone"
            aria-label={muted ? t.mute : t.unmute}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
          <button
            onClick={() => setBenchOpen(true)}
            data-cursor="default"
            className="relative flex h-9 items-center gap-2 rounded-full border border-wood-700/40 pl-3 pr-4 text-wood-200/70 transition-colors hover:border-wood-300 hover:text-bone"
            aria-label={t.openBench}
          >
            <Armchair size={15} />
            <span className="font-sans text-[10px] uppercase tracking-wide-luxe">{t.bench}</span>
            {count > 0 && (
              <span
                className="ml-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-sans text-[9px] text-wood-900"
                style={{ background: accent }}
              >
                {count}
              </span>
            )}
          </button>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="no-scrollbar flex h-full w-full snap-y-mandatory flex-col overflow-y-auto overflow-x-hidden sm:snap-x-mandatory sm:flex-row sm:overflow-x-auto sm:overflow-y-hidden"
        style={{ scrollBehavior: 'smooth' }}
      >
        {COLLECTIONS.map((c, i) => (
          <Room key={c.id} collection={c} index={i} total={total} onOpenGarment={setGarment} scrollProgress={scrollYProgress} />
        ))}
      </div>

      <AnimatePresence>
        {active > 0 && <NavArrow side="left" onClick={() => goTo(active - 1)} accent={accent} label={t.prevRoom} />}
        {active < total - 1 && <NavArrow side="right" onClick={() => goTo(active + 1)} accent={accent} label={t.nextRoom} />}
      </AnimatePresence>

      <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
        {COLLECTIONS.map((c, i) => {
          const loc = locCollection(c.id);
          return (
            <button
              key={c.id}
              onClick={() => goTo(i)}
              data-cursor="default"
              className="group flex flex-col items-center"
              aria-label={`${t.room} ${loc.name}`}
            >
              <span
                className="block h-1.5 rounded-full transition-all duration-500"
                style={{
                  width: i === active ? 28 : 8,
                  background: i === active ? accent : 'rgba(244,239,231,0.25)',
                }}
              />
              <span
                className="mt-1.5 font-sans text-[8px] uppercase tracking-wide-luxe transition-opacity"
                style={{ opacity: i === active ? 0.8 : 0, color: accentText }}
              >
                {loc.name}
              </span>
            </button>
          );
        })}
      </div>

      <ProductPanel garment={garment} accent={accent} accentText={accentText} onClose={() => setGarment(null)} />
      <Bench open={benchOpen} onClose={() => setBenchOpen(false)} />
    </div>
  );
}

function NavArrow({
  side,
  onClick,
  accent,
  label,
}: {
  side: 'left' | 'right';
  onClick: () => void;
  accent: string;
  label: string;
}) {
  const isLeft = side === 'left';
  return (
    <motion.button
      onClick={onClick}
      data-cursor="default"
      className={`group absolute top-1/2 z-30 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-wood-700/40 text-wood-200/70 backdrop-blur-sm transition-colors hover:text-bone sm:flex ${
        isLeft ? 'left-5' : 'right-5'
      }`}
      style={{ background: 'rgba(20,14,10,0.4)' }}
      initial={{ opacity: 0, x: isLeft ? -10 : 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: isLeft ? -10 : 10 }}
      transition={{ duration: 0.4 }}
      whileHover={{ borderColor: accent }}
      aria-label={label}
    >
      {isLeft ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
    </motion.button>
  );
}
