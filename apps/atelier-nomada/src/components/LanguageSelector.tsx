import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check } from 'lucide-react';
import { useLang } from '@/store/lang';
import type { Lang } from '@/data/i18n';

export default function LanguageSelector() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [open]);

  const options: { code: Lang; label: string }[] = [
    { code: 'es', label: t.spanish },
    { code: 'en', label: t.english },
  ];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        data-cursor="default"
        className="flex h-9 items-center gap-2 rounded-full border border-wood-700/40 px-3 text-wood-200/70 transition-colors hover:border-wood-300 hover:text-bone"
        aria-label={t.language}
      >
        <Globe size={14} />
        <span className="font-sans text-[10px] uppercase tracking-wide-luxe">{lang}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute right-0 top-11 z-50 w-36 overflow-hidden rounded-xl border border-wood-700/50 shadow-2xl"
            style={{ background: 'rgba(28,22,18,0.96)' }}
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {options.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  onClick={() => {
                    setLang(opt.code);
                    setOpen(false);
                  }}
                  data-cursor="default"
                  className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-wood-700/20"
                >
                  <span
                    className="font-display text-sm italic"
                    style={{ color: active ? '#f0e2cf' : '#cfc4b0' }}
                  >
                    {opt.label}
                  </span>
                  {active && <Check size={13} className="text-wood-300" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
