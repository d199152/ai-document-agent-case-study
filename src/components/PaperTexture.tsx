/**
 * Subtle fine monochrome stipple grain overlay inspired by archival print / editorial studios.
 * Renders crisp 1x1 pixel film noise at gentle opacity across both light and dark stages
 * without blurring typography or cluttering screenshots.
 */
export function PaperTextureOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30"
      aria-hidden="true"
      style={{
        backgroundImage: "url('/assets/film_noise.png')",
        backgroundRepeat: 'repeat',
        backgroundSize: '180px 180px',
        opacity: 0.048,
      }}
    />
  );
}
