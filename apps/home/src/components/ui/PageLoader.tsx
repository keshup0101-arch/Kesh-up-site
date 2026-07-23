/**
 * PageLoader — brief initial load veil (max ~900ms).
 * Shows a hand-drawn Keshup isotipo being drawn via stroke-dashoffset, over
 * the paper background — no generic spinner.
 */
export default function PageLoader({ leaving }: { leaving: boolean }) {
  return (
    <div
      className={`loader-veil fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-paper ${leaving ? 'is-leaving' : ''}`}
      aria-hidden="true"
    >
      <img
        src="/logo-keshup.png"
        alt=""
        className="loader-logo-img h-16 w-16 object-contain"
        draggable={false}
      />
      <span className="loader-wordmark mt-4 font-kalam text-xl font-bold text-ink">
        Keshup
      </span>
    </div>
  );
}
