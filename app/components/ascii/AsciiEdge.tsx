const RIGHT = "▓▒\n".repeat(120);
const BOTTOM = "▓".repeat(260) + "\n" + "▒".repeat(260);

/**
 * Canto extruido con caracteres, a la derecha y debajo del elemento padre
 * (que debe ser `relative`). `size` en px.
 */
export function AsciiEdge({ size = 12, className = "text-matrix-green/25" }: { size?: number; className?: string }) {
  const text = { fontSize: size / 1.2, lineHeight: `${size / 2}px` };
  return (
    <span
      aria-hidden
      className={`pointer-events-none select-none absolute inset-0 font-mono transition-colors duration-200 ${className}`}
    >
      <span
        className="absolute left-full overflow-hidden whitespace-pre"
        style={{ ...text, top: size, bottom: 0, width: size }}
      >
        {RIGHT}
      </span>
      <span
        className="absolute top-full overflow-hidden whitespace-pre"
        style={{ ...text, left: size, right: -size, height: size }}
      >
        {BOTTOM}
      </span>
    </span>
  );
}
