import { useLanguage } from '../../context/LanguageContext';
import type { Lang } from '../../data/translations';

/**
 * LanguageToggle — styled as two little notebook index-tab dividers
 * (like the cut tabs on a sketchbook's edge) rather than a standard UI pill.
 */
export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  const options: { code: Lang; label: string }[] = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div
      className="flex items-end gap-1"
      role="group"
      aria-label="Language selector"
    >
      {options.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            className={`relative -mb-px px-2.5 pb-1 pt-2 font-kalam text-xs font-bold tracking-wider transition-all duration-200 ${
              active
                ? 'z-10 rounded-t-md rounded-br-sm bg-terracota text-paper shadow-[2px_2px_6px_-1px_rgba(61,43,34,0.3)]'
                : 'z-0 rounded-t-sm border border-b-0 border-ink/20 bg-paper/70 text-ink/55 hover:text-terracota'
            }`}
            style={{
              /* Slight staggered tab heights, like real index dividers. */
              marginTop: active ? 0 : opt.code === 'es' ? '4px' : '8px',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
