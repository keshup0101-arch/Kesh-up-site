type Props = {
  size?: number;
  className?: string;
};

/**
 * KeshHead — the real Keshup mark, shown small next to quote signatures
 * ("— Kesh") so the attribution reads as literally his, using the actual
 * brand mark instead of a generic placeholder illustration.
 */
export default function KeshHead({ size = 44, className = '' }: Props) {
  return (
    <img
      src="/logo-keshup.png"
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={`select-none object-contain ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}
