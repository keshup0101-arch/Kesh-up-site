/**
 * Watermark — a near-invisible, tiled authorship mark rendered on every
 * page. It exists purely as evidence of original authorship (so Keshup can
 * show a cloned/stolen copy of the site still carries his mark baked into
 * every screenshot), not as a visible design element.
 *
 * Deliberately subtle: very low opacity, small text, blended with
 * `mix-blend-mode: multiply` so it reads as paper texture rather than a
 * "watermark" banner. `pointer-events: none` so it never interferes with
 * clicks, selection, or accessibility. Fixed positioning means it shows up
 * consistently on every route without needing to be added per-page.
 */
export default function Watermark() {
  // Tiny tiled SVG data URI: repeats "Keshup" diagonally across the page.
  const tile =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Ctext x='10' y='120' transform='rotate(-28 10 120)' font-family='Kalam, cursive' font-size='15' fill='%233D2B22'%3EKeshup.dev%3C/text%3E%3C/svg%3E";

  return (
    <div
      aria-hidden="true"
      data-authorship="Diseñado y desarrollado por Keshup — keshup0101@gmail.com"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        pointerEvents: 'none',
        opacity: 0.025,
        mixBlendMode: 'multiply',
        backgroundImage: `url("${tile}")`,
        backgroundRepeat: 'repeat',
      }}
    />
  );
}
