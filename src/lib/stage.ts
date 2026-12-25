/** Papan simulasi: navy yang sama di kedua tema, jadi warna canvas boleh tetap. */
export const STAGE = {
  bg: "#111a4a",
  grid: "rgba(255,255,255,0.07)",
  axis: "#9fb0ea",
  text: "#c3cdf0",
  chalk: "#ffffff",
  truth: "#2dd4cf",
  warm: "#ffb86b",
} as const;

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Samakan resolusi canvas dengan layar, lalu gambar dalam piksel CSS. */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const { width, height } = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(width * dpr);
  const h = Math.round(height * dpr);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

export function tracePath(ctx: CanvasRenderingContext2D, pts: { x: number; y: number }[], px: (x: number) => number, py: (y: number) => number) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(px(p.x), py(p.y)) : ctx.moveTo(px(p.x), py(p.y))));
  ctx.stroke();
}
