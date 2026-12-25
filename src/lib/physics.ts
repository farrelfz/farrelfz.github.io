/** Mesin fisika murni: tanpa React, tanpa DOM, deterministik, dan diuji di physics.test.ts. */

export interface Point {
  x: number;
  y: number;
}

export interface Sample extends Point {
  t: number;
  vx: number;
  vy: number;
}

export interface LaunchParams {
  /** m/s */
  speed: number;
  /** derajat terhadap horizontal */
  angle: number;
  /** m/s² */
  g: number;
  /** kg, hanya berpengaruh bila `drag` aktif */
  mass: number;
  drag: boolean;
  /** tinggi awal, m */
  height?: number;
}

/** k dalam F = k·v² (kg/m), setara bola berdiameter ±26 cm di udara. */
export const DRAG_K = 0.015;
const DT = 1 / 240;
const MAX_T = 300;

/** Satu langkah Runge–Kutta orde 4 untuk sistem y' = f(y). */
export function rk4(y: number[], dt: number, f: (y: number[]) => number[]): number[] {
  const add = (a: number[], b: number[], k: number) => a.map((v, i) => v + b[i] * k);
  const k1 = f(y);
  const k2 = f(add(y, k1, dt / 2));
  const k3 = f(add(y, k2, dt / 2));
  const k4 = f(add(y, k3, dt));
  return y.map((v, i) => v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

/** Seluruh penerbangan sampai menyentuh tanah; sampel terakhir tepat di y = 0. */
export function simulateLaunch({ speed, angle, g, mass, drag, height = 0 }: LaunchParams): Sample[] {
  const rad = (angle * Math.PI) / 180;
  const k = drag ? DRAG_K / mass : 0;
  const f = ([, , vx, vy]: number[]) => {
    const v = Math.hypot(vx, vy);
    return [vx, vy, -k * v * vx, -g - k * v * vy];
  };
  let s = [0, height, speed * Math.cos(rad), speed * Math.sin(rad)];
  const out: Sample[] = [{ t: 0, x: s[0], y: s[1], vx: s[2], vy: s[3] }];
  for (let i = 1; i * DT < MAX_T; i++) {
    const next = rk4(s, DT, f);
    if (next[1] <= 0) {
      const r = s[1] === next[1] ? 1 : s[1] / (s[1] - next[1]);
      const lerp = (j: number) => s[j] + (next[j] - s[j]) * r;
      out.push({ t: (i - 1 + r) * DT, x: lerp(0), y: 0, vx: lerp(2), vy: lerp(3) });
      return out;
    }
    s = next;
    out.push({ t: i * DT, x: s[0], y: s[1], vx: s[2], vy: s[3] });
  }
  return out;
}

/** Keadaan pada waktu t. Animasi memutar ulang hasil ini, jadi tidak bergantung pada refresh rate layar. */
export function sampleAt(samples: Sample[], t: number): Sample {
  const last = samples[samples.length - 1];
  if (!Number.isFinite(t)) return t === Infinity ? last : samples[0];
  if (t >= last.t) return last;
  return samples[Math.max(0, Math.floor(t / DT))];
}

export const maxHeight = (samples: Sample[]) => samples.reduce((m, s) => Math.max(m, s.y), 0);

export type PathShape = "parabola" | "impetus" | "diagonal" | "drop" | "rising" | "incomplete";

export interface Diagnosis {
  shape: PathShape;
  /** selisih rata-rata garis pengguna terhadap lintasan sebenarnya, meter */
  meanError: number;
  /** x titik jatuh tebakan dikurangi x sebenarnya, meter */
  landingError: number;
}

/** n titik berjarak sama sepanjang busur. */
export function resample(path: Point[], n: number): Point[] {
  const cum = [0];
  for (let i = 1; i < path.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].y - path[i - 1].y));
  }
  const total = cum[cum.length - 1];
  let j = 1;
  return Array.from({ length: n }, (_, i) => {
    const d = (total * i) / (n - 1);
    while (j < path.length - 1 && cum[j] < d) j++;
    const seg = cum[j] - cum[j - 1] || 1;
    const r = Math.min(1, Math.max(0, (d - cum[j - 1]) / seg));
    return {
      x: path[j - 1].x + (path[j].x - path[j - 1].x) * r,
      y: path[j - 1].y + (path[j].y - path[j - 1].y) * r,
    };
  });
}

const N = 48;
const meanDistance = (a: Point[], b: Point[]) =>
  a.reduce((s, p, i) => s + Math.hypot(p.x - b[i].x, p.y - b[i].y), 0) / a.length;

/** Bentuk acuan dalam koordinat ternormalisasi: mulai (0,1), jatuh (1,0). */
const TEMPLATES: [PathShape, Point[]][] = [
  ["parabola", Array.from({ length: 41 }, (_, i) => ({ x: i / 40, y: 1 - (i / 40) ** 2 }))],
  ["diagonal", [{ x: 0, y: 1 }, { x: 1, y: 0 }]],
  ["impetus", [{ x: 0, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 0 }]],
];

/**
 * Cocokkan tebakan untuk benda yang meluncur mendatar dari tepi setinggi `height`
 * dengan model intuitif yang umum. `drawn` dan `truth` dalam meter, dimulai di tepi.
 */
export function diagnosePath(drawn: Point[], truth: Point[], height: number): Diagnosis {
  const none: Diagnosis = { shape: "incomplete", meanError: 0, landingError: 0 };
  if (drawn.length < 2) return none;
  const end = drawn[drawn.length - 1];
  if (end.y > height * 0.12) return none;

  const landing = truth[truth.length - 1].x;
  const meanError = meanDistance(resample(drawn, N), resample(truth, N));
  const landingError = end.x - landing;
  const width = drawn.reduce((m, p) => Math.max(m, p.x), -Infinity);
  const peakY = drawn.reduce((m, p) => Math.max(m, p.y), -Infinity);

  let shape: PathShape;
  if (peakY > height * 1.12) shape = "rising";
  else if (width < landing * 0.18) shape = "drop";
  else {
    const norm = resample(drawn.map((p) => ({ x: p.x / width, y: p.y / height })), N);
    shape = TEMPLATES.map(([s, t]) => [s, meanDistance(norm, resample(t, N))] as const).reduce((a, b) =>
      b[1] < a[1] ? b : a,
    )[0];
  }
  return { shape, meanError, landingError };
}

/** Bandul ganda, massa dan panjang sama (m = l = 1). Keadaan: [θ1, θ2, ω1, ω2]. */
export function stepPendulum(s: number[], dt: number, g = 9.81): number[] {
  return rk4(s, dt, ([a, b, wa, wb]) => {
    const d = a - b;
    const den = 3 - Math.cos(2 * d);
    return [
      wa,
      wb,
      (-3 * g * Math.sin(a) - g * Math.sin(a - 2 * b) - 2 * Math.sin(d) * (wb * wb + wa * wa * Math.cos(d))) / den,
      (2 * Math.sin(d) * (2 * wa * wa + 2 * g * Math.cos(a) + wb * wb * Math.cos(d))) / den,
    ];
  });
}

export function pendulumEnergy([a, b, wa, wb]: number[], g = 9.81): number {
  return wa * wa + 0.5 * wb * wb + wa * wb * Math.cos(a - b) - g * (2 * Math.cos(a) + Math.cos(b));
}
