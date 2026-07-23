import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { UI_STRINGS, LOCALIZED, ENTRANCE_POEM, tVar, formatPrice, type Lang, type UI, type LocalizedCollection } from '@/data/i18n';

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: UI;
  entrancePoem: string;
  collection: (id: string) => LocalizedCollection;
  variation: (name: string) => string;
  price: (p: number) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es');

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: UI_STRINGS[lang],
      entrancePoem: ENTRANCE_POEM[lang],
      collection: (id: string) => LOCALIZED[lang][id],
      variation: (name: string) => tVar(name, lang),
      price: (p: number) => formatPrice(p, lang),
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}
