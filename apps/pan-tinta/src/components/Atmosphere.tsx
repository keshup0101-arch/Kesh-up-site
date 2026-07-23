/**
 * Fixed full-viewport atmosphere layers. Sits above content, below UI controls.
 * Renders the colour overlay, soft veil, sunlight shaft, window glow, night
 * specks, vignette and film grain — all driven by the global light state via
 * CSS custom properties that LightProvider sets on :root.
 *
 * Also renders warm "light island" radial gradients that emerge at night,
 * placing pools of candlelight near each content section so the scene reads
 * as intimate candlelight rather than uniform darkness.
 */
export default function Atmosphere() {
  return (
    <div aria-hidden="true">
      <div className="atmo-window-glow" />
      <div className="atmo-shaft" />
      <div className="atmo-tint" />
      <div className="atmo-veil" />
      {/* warm light islands — visible at night, invisible by day */}
      <div className="atmo-light-islands" />
      <div className="atmo-stars" />
      <div className="atmo-vignette" />
      <div className="atmo-grain" />
    </div>
  );
}
