/**
 * Decorative QR placeholder. It is deterministic for a given value so every stylist gets
 * a unique-looking code; replace with a real QR generator (e.g. `qrcode`) before launch.
 */
export function QrCode({ value, size = 84, className }: { value: string; size?: number; className?: string }) {
  const n = 21;
  let seed = 0;
  for (let i = 0; i < value.length; i++) seed = (seed * 31 + value.charCodeAt(i)) >>> 0;
  const rand = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return ((seed >>> 0) % 1000) / 1000;
  };
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  const cells: string[] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inFinder(x, y) && rand() > 0.52) cells.push(`M${x} ${y}h1v1h-1z`);
  const finder = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1 -1 ${n + 2} ${n + 2}`}
      role="img"
      aria-label={`QR code placeholder for ${value}`}
      shapeRendering="crispEdges"
      className={className}
    >
      <rect x={-1} y={-1} width={n + 2} height={n + 2} fill="#F7F2EC" rx={1.5} />
      <path d={`${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}`} fill="#1E1A1D" fillRule="evenodd" />
      <path d={cells.join("")} fill="#1E1A1D" />
    </svg>
  );
}
