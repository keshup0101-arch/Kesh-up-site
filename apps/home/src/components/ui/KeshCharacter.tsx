import { useLanguage } from '../../context/LanguageContext';
import { KESH_ASSETS } from '../../data/keshAssets';

export type KeshPose =
  | 'saludando'
  | 'señalando'
  | 'señalando-alt'
  | 'con-laptop'
  | 'sentado-1'
  | 'sentado-2'
  | 'escribiendo-1'
  | 'escribiendo-2'
  | 'neutral';

type Props = {
  pose?: KeshPose;
  size?: number;
  speech?: string;
  className?: string;
  /** When true, the image fills its wrapper width (set via className with
      arbitrary Tailwind values like w-[190px] md:w-[380px]) instead of using
      maxWidth/maxHeight constraints. Gives exact fixed pixel sizes. */
  fixed?: boolean;
  /** Eager-load this instance (hero Kesh) instead of lazy-loading. */
  priority?: boolean;
};

const PNG_TO_WEBP = (png: string) => png.replace(/\.png$/, '.webp');

/**
 * Kesh — the red panda mascot of the Keshup studio.
 *
 * Renders the real illustrated asset for the requested pose, served as WebP
 * with a PNG fallback via <picture>. Falls back to the `neutral` pose when
 * the requested pose is not in the asset map.
 */
export default function KeshCharacter({
  pose = 'neutral',
  size = 160,
  speech,
  className = '',
  fixed = false,
  priority = false,
}: Props) {
  const { t } = useLanguage();
  const src = KESH_ASSETS[pose ?? 'neutral'] ?? KESH_ASSETS['neutral'];
  const label = `${t.kesh.placeholder} — ${pose}`;

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <picture>
        <source srcSet={PNG_TO_WEBP(src)} type="image/webp" />
        <img
          src={src}
          alt={label}
          width={size}
          height={size}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className={`select-none object-contain drop-shadow-[0_8px_16px_rgba(61,43,34,0.18)] ${fixed ? 'h-auto' : 'h-auto w-auto'}`}
          style={fixed ? { width: `${size}px`, height: 'auto', maxWidth: 'none' } : { maxWidth: size, maxHeight: size }}
          draggable={false}
        />
      </picture>

      {speech && (
        <div className="relative mt-4 max-w-[15rem] rotate-[3deg] rounded-sm bg-mustard/70 px-4 py-3 font-kalam text-sm leading-snug text-ink shadow-paper">
          {speech}
          {/* folded corner */}
          <span
            className="absolute -bottom-2 left-3 h-3 w-3 rotate-45 bg-mustard/70"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
