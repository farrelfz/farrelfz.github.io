import assert from "node:assert/strict";
import { test } from "node:test";
import { diagnosePath, maxHeight, pendulumEnergy, sampleAt, simulateLaunch, stepPendulum, type Point } from "./physics.ts";

const base = { speed: 30, angle: 45, g: 9.8, mass: 5, drag: false };
const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} ≉ ${b}`);

test("vakum cocok dengan solusi analitik", () => {
  const run = simulateLaunch(base);
  const end = run[run.length - 1];
  near(end.x, (30 * 30) / 9.8, 0.05);
  near(maxHeight(run), (30 * Math.SQRT1_2) ** 2 / (2 * 9.8), 0.01);
  assert.equal(end.y, 0);
});

test("massa tidak berpengaruh di vakum, tetapi berpengaruh dengan hambatan udara", () => {
  const range = (mass: number, drag: boolean) => simulateLaunch({ ...base, mass, drag }).at(-1)!.x;
  assert.equal(range(1, false), range(20, false));
  assert.ok(range(1, true) < range(20, true));
  assert.ok(range(20, true) < range(20, false));
});

test("sampleAt berhenti di titik jatuh", () => {
  const run = simulateLaunch(base);
  assert.deepEqual(sampleAt(run, 999), run.at(-1));
  assert.deepEqual(sampleAt(run, 0), run[0]);
});

const H = 20;
const truth = simulateLaunch({ speed: 15, angle: 0, g: 9.8, mass: 1, drag: false, height: H });
const L = truth.at(-1)!.x;
const curve = (f: (u: number) => Point) => Array.from({ length: 30 }, (_, i) => f(i / 29));

test("diagnosis mengenali tiap model intuitif", () => {
  const shape = (p: Point[]) => diagnosePath(p, truth, H).shape;
  assert.equal(shape(curve((u) => ({ x: u * L * 0.8, y: H * (1 - u * u) }))), "parabola");
  assert.equal(shape(curve((u) => ({ x: u * L, y: H * (1 - u) }))), "diagonal");
  assert.equal(shape([{ x: 0, y: H }, { x: 18, y: H }, { x: 19, y: 0 }]), "impetus");
  assert.equal(shape([{ x: 0, y: H }, { x: 1, y: 0 }]), "drop");
  assert.equal(shape([{ x: 0, y: H }, { x: 10, y: H * 1.4 }, { x: 25, y: 0 }]), "rising");
  assert.equal(shape([{ x: 0, y: H }, { x: 10, y: H }]), "incomplete");
});

test("tebakan sempurna bernilai galat nol", () => {
  const d = diagnosePath(truth, truth, H);
  near(d.meanError, 0, 1e-9);
  near(d.landingError, 0, 1e-9);
});

test("bandul ganda menjaga energi", () => {
  let s = [2, 2.5, 0, 0];
  const e0 = pendulumEnergy(s);
  for (let i = 0; i < 240 * 20; i++) s = stepPendulum(s, 1 / 240);
  near(pendulumEnergy(s), e0, 0.05);
});

test("simulateLaunch dengan tinggi awal", () => {
  const drop = 10;
  const run = simulateLaunch({ speed: 15, angle: 0, g: 9.8, mass: 1, drag: false, height: drop });
  assert.equal(run[0].y, drop);
  assert.equal(run.at(-1)!.y, 0);
  near(run.at(-1)!.t, Math.sqrt((2 * drop) / 9.8), 0.01);
  near(run.at(-1)!.x, 15 * Math.sqrt((2 * drop) / 9.8), 0.05);
});

test("hambatan udara membuang energi", () => {
  const speed = 30;
  const run = simulateLaunch({ ...base, speed, drag: true });
  const launched = Math.hypot(run[0].vx, run[0].vy);
  const landed = Math.hypot(run.at(-1)!.vx, run.at(-1)!.vy);
  near(launched, speed, 1e-9);
  assert.ok(landed < launched, `kelajuan akhir ${landed} < awal ${launched}`);
});

test("diagnosePath menangani masukan tidak lengkap dan titik duplikat", () => {
  assert.deepEqual(diagnosePath([], truth, H), { shape: "incomplete", meanError: 0, landingError: 0 });
  assert.equal(diagnosePath([{ x: 0, y: H }], truth, H).shape, "incomplete");
  const duplicate = diagnosePath([{ x: 0, y: H }, { x: 0, y: H }, { x: L * 0.8, y: 0 }], truth, H);
  assert.notEqual(duplicate.shape, "incomplete");
  // Batas toleransi menyentuh tanah: height * 0.12.
  assert.equal(diagnosePath([{ x: 0, y: H }, { x: 5, y: H * 0.13 }], truth, H).shape, "incomplete");
  assert.notEqual(diagnosePath([{ x: 0, y: H }, { x: 5, y: H * 0.11 }], truth, H).shape, "incomplete");
});

test("landingError bertanda sesuai arah meleset", () => {
  assert.ok(diagnosePath([{ x: 0, y: H }, { x: L * 0.7, y: 0 }], truth, H).landingError < 0);
  assert.ok(diagnosePath([{ x: 0, y: H }, { x: L * 1.3, y: 0 }], truth, H).landingError > 0);
});

test("bandul ganda divergen untuk selisih sudut awal kecil", () => {
  let a = [2.0, 2.4, 0, 0];
  let b = [2.0 + (0.01 * Math.PI) / 180, 2.4, 0, 0];
  const tip = (s: number[]) => {
    const x = Math.sin(s[0]) + Math.sin(s[1]);
    const y = Math.cos(s[0]) + Math.cos(s[1]);
    return { x, y };
  };
  const separation = () => {
    const pa = tip(a);
    const pb = tip(b);
    return Math.hypot(pa.x - pb.x, pa.y - pb.y);
  };
  assert.ok(separation() < 1e-3);
  for (let i = 0; i < 240 * 12; i++) {
    a = stepPendulum(a, 1 / 240);
    b = stepPendulum(b, 1 / 240);
  }
  assert.ok(separation() > 0.5, `selisih ujung ${separation()} m`);
});

test("input tepi: sampleAt negatif/non-finite dan kecepatan nol", () => {
  const run = simulateLaunch(base);
  assert.deepEqual(sampleAt(run, -1), run[0]);
  assert.deepEqual(sampleAt(run, -Infinity), run[0]);
  assert.deepEqual(sampleAt(run, NaN), run[0]);
  assert.deepEqual(sampleAt(run, Infinity), run.at(-1));
  const drop = simulateLaunch({ ...base, speed: 0, height: 10 });
  assert.equal(drop.at(-1)!.x, 0);
  assert.equal(drop.at(-1)!.y, 0);
  near(drop.at(-1)!.t, Math.sqrt(20 / 9.8), 0.01);
  assert.equal(simulateLaunch({ ...base, speed: 0 }).at(-1)!.y, 0);
});

test("simulateLaunch berhenti pada batas MAX_T jika tidak menyentuh tanah", () => {
  const run = simulateLaunch({ speed: 10, angle: 45, g: 0, mass: 1, drag: false, height: 1 });
  const end = run.at(-1)!;
  assert.ok(end.t < 300 && end.t > 299.9, `t akhir ${end.t} tidak mendekati MAX_T`);
  assert.ok(end.y > 0, `y akhir ${end.y} seharusnya masih di udara`);
  assert.ok(Number.isFinite(end.x) && Number.isFinite(end.y));
});
