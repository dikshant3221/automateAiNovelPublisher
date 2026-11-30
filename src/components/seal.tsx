/** The house printer's mark — drawn, not generated, so it holds at 16px. */
export function Seal({ className = "w-8 h-8", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Imprint printer's seal" fill="none">
      <circle cx="50" cy="50" r="47" stroke={color} strokeWidth="1.4" />
      <circle cx="50" cy="50" r="41.5" stroke={color} strokeWidth="0.6" />
      <path
        id="imprint-ring"
        d="M50 50 m -33 0 a 33 33 0 1 1 66 0 a 33 33 0 1 1 -66 0"
        fill="none"
        stroke="none"
      />
      <text
        fill={color}
        style={{ fontFamily: "var(--font-mono)", fontSize: 7.6, letterSpacing: "2.1px" }}
        textLength="206"
      >
        <textPath href="#imprint-ring" startOffset="2">
          IMPRINT · DAILY NOVEL PRESS · MMXXVI ·
        </textPath>
      </text>
      {/* the nib */}
      <path d="M50 27 C 58.5 40 61.5 48.5 61.5 55 C 61.5 63.5 56.5 70.5 50 74.5 C 43.5 70.5 38.5 63.5 38.5 55 C 38.5 48.5 41.5 40 50 27 Z" stroke={color} strokeWidth="1.5" />
      <path d="M50 40.5 L50 70" stroke={color} strokeWidth="1.1" />
      <circle cx="50" cy="54" r="3.4" fill={color} />
      <path d="M31.5 55 L36.5 55 M63.5 55 L68.5 55" stroke={color} strokeWidth="1.2" />
    </svg>
  );
}
