import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CartProvider } from '@/store/cart';
import { LangProvider } from '@/store/lang';
import Entrance from '@/components/Entrance';
import Atelier from '@/components/Atelier';
import CustomCursor from '@/components/CustomCursor';
import LanguageSelector from '@/components/LanguageSelector';

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <LangProvider>
      <CartProvider>
        <div className="relative h-screen w-screen overflow-hidden bg-ink">
          <CustomCursor />
          <div className="grain-overlay" />

          {/* Atelier is mounted but hidden until entered — no content leaks
              through the doors because it's display:none, not just z-stacked. */}
          <div
            className="absolute inset-0"
            style={{ display: entered ? 'block' : 'none' }}
          >
            <Atelier />
          </div>

          {/* Entrance sits on top while active. When entered, it fades out
              and is removed from the tree, revealing the atelier below. */}
          <AnimatePresence>
            {!entered && (
              <motion.div
                key="entrance"
                className="absolute inset-0 z-40"
                exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Entrance onEnter={() => setEntered(true)} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Persistent language selector — visible on every screen */}
          <div className="pointer-events-none absolute right-6 top-6 z-[60]">
            <div className="pointer-events-auto">
              <LanguageSelector />
            </div>
          </div>
        </div>
      </CartProvider>
    </LangProvider>
  );
}
