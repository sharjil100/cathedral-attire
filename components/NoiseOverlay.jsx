/* ----------------------------------------------------------------------------
   NoiseOverlay
   Fixed, full-screen film-grain layer (SVG feTurbulence) sitting above content
   but ignoring pointer events. Gives the whole page a gritty zine texture.
   Server component — no interactivity needed.
---------------------------------------------------------------------------- */
export default function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] mix-blend-soft-light opacity-[0.10]"
    >
      <svg className="h-full w-full animate-grain" xmlns="http://www.w3.org/2000/svg">
        <filter id="grain-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        {/* Oversized rect so the grain can drift without exposing edges. */}
        <rect x="-25%" y="-25%" width="150%" height="150%" filter="url(#grain-noise)" />
      </svg>
    </div>
  );
}
