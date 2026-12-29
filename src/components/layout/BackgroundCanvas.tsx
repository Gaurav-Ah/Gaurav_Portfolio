export default function BackgroundCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08080A]"
    >
      {/* Lightweight static architectural grid */}
      <div className="absolute inset-0 arch-grid opacity-100" />

      {/* Lightweight static CSS radial-gradient spotlight (zero blur filter overhead) */}
      <div
        className="absolute -top-44 left-1/2 -translate-x-1/2 w-[960px] h-[540px] opacity-40"
        style={{
          background:
            'radial-gradient(circle at 48% 36%, #FF5A1A 0%, #A62600 42%, #140907 78%, transparent 100%)',
        }}
      />

      {/* Subtle SVG film-grain overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay">
        <filter id="obsidian-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#obsidian-grain)" />
      </svg>
    </div>
  );
}
