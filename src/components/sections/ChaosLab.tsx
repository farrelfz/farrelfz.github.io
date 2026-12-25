import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { stepPendulum } from "@/lib/physics";
import { STAGE, fitCanvas, prefersReducedMotion, tracePath } from "@/lib/stage";

const DT = 1 / 240;
const MAX_TRAIL = 700;
const TRAIL_EVERY = 4;
const REDUCED_DURATION = 12;
const THETA1_INIT = 2.0;
const THETA2_INIT = 2.4;

const OFFSETS = [
  { deg: 1, label: "1°" },
  { deg: 0.1, label: "0,1°" },
  { deg: 0.01, label: "0,01°" },
] as const;

interface Sim {
  a: number[];
  b: number[];
  t: number;
  acc: number;
  steps: number;
  /** Waktu readout terakhir; ikut sim supaya "Ulangi"/ganti offset tidak membeku. */
  lastReadout: number;
  trailA: { x: number; y: number }[];
  trailB: { x: number; y: number }[];
}

const bobs = (s: number[]) => {
  const x1 = Math.sin(s[0]);
  const y1 = Math.cos(s[0]);
  const x2 = x1 + Math.sin(s[1]);
  const y2 = y1 + Math.cos(s[1]);
  return { x1, y1, x2, y2 };
};

const distance = (sim: Sim) => {
  const a = bobs(sim.a);
  const b = bobs(sim.b);
  return Math.hypot(a.x2 - b.x2, a.y2 - b.y2);
};

const makeSim = (deg: number): Sim => {
  const a = [THETA1_INIT, THETA2_INIT, 0, 0];
  const b = [THETA1_INIT + (deg * Math.PI) / 180, THETA2_INIT, 0, 0];
  const pa = bobs(a);
  const pb = bobs(b);
  return {
    a,
    b,
    t: 0,
    acc: 0,
    steps: 0,
    lastReadout: 0,
    trailA: [{ x: pa.x2, y: pa.y2 }],
    trailB: [{ x: pb.x2, y: pb.y2 }],
  };
};

const advanceOneStep = (sim: Sim) => {
  sim.a = stepPendulum(sim.a, DT);
  sim.b = stepPendulum(sim.b, DT);
  sim.t += DT;
  sim.steps += 1;
  if (sim.steps % TRAIL_EVERY === 0) {
    const pa = bobs(sim.a);
    const pb = bobs(sim.b);
    sim.trailA.push({ x: pa.x2, y: pa.y2 });
    sim.trailB.push({ x: pb.x2, y: pb.y2 });
    if (sim.trailA.length > MAX_TRAIL) sim.trailA.shift();
    if (sim.trailB.length > MAX_TRAIL) sim.trailB.shift();
  }
};

const precompute = (sim: Sim) => {
  const steps = Math.round(REDUCED_DURATION / DT);
  for (let i = 0; i < steps; i++) advanceOneStep(sim);
};

export function ChaosLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const simRef = useRef<Sim>(makeSim(OFFSETS[0].deg));
  const lastOffsetRef = useRef<number>(OFFSETS[0].deg);
  const [offsetDeg, setOffsetDeg] = useState<number>(OFFSETS[0].deg);
  const [readout, setReadout] = useState(() => ({ t: 0, dist: distance(simRef.current) }));
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [visible, setVisible] = useState(true);
  const activeOffset = OFFSETS.find((o) => o.deg === offsetDeg) ?? OFFSETS[0];

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { ctx, width, height } = fitCanvas(canvas);
    const sim = simRef.current;
    const cx = width / 2;
    const cy = height * 0.44;
    const arm = Math.min(width, height) * 0.21;
    const px = (x: number) => cx + x * arm;
    const py = (y: number) => cy + y * arm;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = STAGE.truth;
    ctx.lineWidth = 2;
    tracePath(ctx, sim.trailA, px, py);
    ctx.strokeStyle = STAGE.warm;
    tracePath(ctx, sim.trailB, px, py);
    ctx.globalAlpha = 1;

    const pa = bobs(sim.a);
    const pb = bobs(sim.b);

    ctx.strokeStyle = STAGE.truth;
    ctx.lineWidth = 2;
    tracePath(ctx, [{ x: 0, y: 0 }, { x: pa.x1, y: pa.y1 }, { x: pa.x2, y: pa.y2 }], px, py);
    ctx.fillStyle = STAGE.truth;
    ctx.beginPath();
    ctx.arc(px(pa.x1), py(pa.y1), 5, 0, Math.PI * 2);
    ctx.arc(px(pa.x2), py(pa.y2), 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = STAGE.warm;
    ctx.lineWidth = 2;
    tracePath(ctx, [{ x: 0, y: 0 }, { x: pb.x1, y: pb.y1 }, { x: pb.x2, y: pb.y2 }], px, py);
    ctx.fillStyle = STAGE.warm;
    ctx.beginPath();
    ctx.arc(px(pb.x1), py(pb.y1), 6, 0, Math.PI * 2);
    ctx.arc(px(pb.x2), py(pb.y2), 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = STAGE.chalk;
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  useEffect(() => {
    const isInitial = lastOffsetRef.current === offsetDeg && simRef.current.steps === 0;
    const sim = isInitial ? simRef.current : makeSim(offsetDeg);
    lastOffsetRef.current = offsetDeg;
    simRef.current = sim;
    if (prefersReducedMotion()) {
      precompute(sim);
      setPlaying(false);
      setReadout({ t: sim.t, dist: distance(sim) });
    } else {
      setPlaying(true);
      if (!isInitial) setReadout({ t: sim.t, dist: distance(sim) });
    }
    draw();
  }, [offsetDeg, draw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => {
      resize.disconnect();
      io.disconnect();
    };
  }, [draw]);

  useEffect(() => {
    if (!playing || !visible) return;
    let raf = 0;
    let last = performance.now();
    const tick = (ts: number) => {
      const sim = simRef.current;
      const frameDt = Math.max(0, Math.min(0.05, (ts - last) / 1000));
      last = ts;
      sim.acc += frameDt;
      while (sim.acc >= DT) {
        advanceOneStep(sim);
        sim.acc -= DT;
      }
      draw();
      if (sim.t - sim.lastReadout >= 0.1) {
        sim.lastReadout = sim.t;
        setReadout({ t: sim.t, dist: distance(sim) });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible, draw]);

  const repeat = () => {
    const sim = makeSim(offsetDeg);
    simRef.current = sim;
    if (prefersReducedMotion()) {
      precompute(sim);
      setReadout({ t: sim.t, dist: distance(sim) });
      setPlaying(false);
    } else {
      setReadout({ t: 0, dist: distance(sim) });
      setPlaying(true);
    }
    draw();
  };

  return (
    <section ref={sectionRef} id="chaos-lab" className="section-padding border-b bg-background">
      <div className="container-max">
        <h2 className="h-display text-3xl text-foreground sm:text-4xl">Selisih sekecil ini</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Dua bandul ganda dilepas hampir bersamaan, sudutnya hanya berbeda {activeOffset.label}. Beberapa
          detik pertama keduanya kembar. Setelah itu tidak ada yang bisa menebak salah satunya dari yang lain.
          Inilah chaos: hukum geraknya pasti, tetapi ramalannya punya batas.
        </p>

        <div className="mt-8 flex flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border" style={{ background: STAGE.bg }}>
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={`Dua bandul ganda dengan selisih sudut awal ${activeOffset.label}. Waktu ${readout.t.toFixed(1)} detik, jarak kedua ujung ${readout.dist.toFixed(2)} meter.`}
              className="block h-[320px] w-full sm:h-[420px]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ background: STAGE.truth }} aria-hidden="true" />
              Bandul A
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ background: STAGE.warm }} aria-hidden="true" />
              Bandul B (+{activeOffset.label})
            </span>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs tabular-nums text-foreground">
            <span>Waktu: {readout.t.toFixed(1)} s</span>
            <span>Jarak kedua ujung: {readout.dist.toFixed(2)} m</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {OFFSETS.map((opt) => (
              <Button
                key={opt.label}
                variant="outline"
                size="sm"
                aria-pressed={offsetDeg === opt.deg}
                onClick={() => setOffsetDeg(opt.deg)}
                className={cn(
                  "h-11 rounded-xl hover:bg-muted hover:text-foreground",
                  offsetDeg === opt.deg && "border-primary bg-muted text-foreground",
                )}
              >
                {opt.label}
              </Button>
            ))}
            <Button variant="outline" size="sm" onClick={() => setPlaying((v) => !v)} className="h-11 rounded-xl hover:bg-muted hover:text-foreground">
              {playing ? <Pause /> : <Play />}
              {playing ? "Jeda" : "Lanjut"}
            </Button>
            <Button variant="outline" size="sm" onClick={repeat} className="h-11 rounded-xl hover:bg-muted hover:text-foreground">
              <RotateCcw />
              Ulangi
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
