import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { FadeIn } from "@/components/ui/AnimationPrimitives";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getIcon } from "@/lib/icons";
import { maxHeight, sampleAt, simulateLaunch, type Sample } from "@/lib/physics";
import { STAGE, fitCanvas, prefersReducedMotion, tracePath } from "@/lib/stage";
import { Compass, Download, Eye, Gauge, Globe2, Lightbulb, Link2, Pause, Play, RotateCcw, Scale, Trash2, Wind } from "lucide-react";

const ENVIRONMENTS = {
  earth: { name: "Bumi", g: 9.8, icon: "globe" },
  moon: { name: "Bulan", g: 1.62, icon: "moon" },
  mars: { name: "Mars", g: 3.71, icon: "circledot" },
  jupiter: { name: "Jupiter", g: 24.79, icon: "orbit" },
} as const;

type EnvKey = keyof typeof ENVIRONMENTS;
const COMPARE_MAX = 4;

function readParams(q: URLSearchParams) {
  const num = (k: string, d: number, lo: number, hi: number) => {
    const raw = q.get(k);
    if (raw === null || raw.trim() === "") return d;
    const v = Number(raw);
    return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d;
  };
  const env = q.get("env") ?? "earth";
  return {
    speed: num("v", 30, 10, 60),
    angle: num("a", 45, 15, 85),
    mass: num("m", 5, 1, 20),
    env: (Object.hasOwn(ENVIRONMENTS, env) ? env : "earth") as EnvKey,
    drag: q.get("drag") === "1",
  };
}

function niceStep(rawMeters: number) {
  const candidates = [2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
  return candidates.find((c) => c >= rawMeters) ?? 1000;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) return;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const head = 6;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.moveTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
  ctx.lineTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
  ctx.stroke();
}

export function PhysicsPlayground() {
  const [params] = useSearchParams();
  const [p, setP] = useState(() => readParams(params));
  const { g } = ENVIRONMENTS[p.env];
  const flight = useMemo(
    () => simulateLaunch({ speed: p.speed, angle: p.angle, mass: p.mass, drag: p.drag, g }),
    [p, g],
  );
  const ideal = useMemo(
    () => simulateLaunch({ speed: p.speed, angle: p.angle, mass: p.mass, drag: false, g }),
    [p, g],
  );
  const [past, setPast] = useState<Sample[][]>([]);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(false);
  const [showVectors, setShowVectors] = useState(true);
  const [t, setT] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<() => void>(() => {});
  const end = flight[flight.length - 1];
  const idealEnd = ideal[ideal.length - 1];
  const simMaxH = useMemo(() => maxHeight(flight), [flight]);
  const idealMaxH = useMemo(() => maxHeight(ideal), [ideal]);
  const now = sampleAt(flight, t);
  const done = t >= end.t;

  // Tautan eksperimen lain di rute yang sama tidak me-remount komponen,
  // jadi ikuti perubahan query tanpa menimpa slider saat mount.
  const lastSearch = useRef(params.toString());
  useEffect(() => {
    const search = params.toString();
    if (search === lastSearch.current) return;
    lastSearch.current = search;
    setP(readParams(params));
    setPlaying(false);
    setT(0);
  }, [params]);

  const change = (patch: Partial<typeof p>) => {
    if (done) setPast((old) => [...old, flight].slice(-COMPARE_MAX));
    setPlaying(false);
    setT(0);
    setP((old) => ({ ...old, ...patch }));
  };

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (ts: number) => {
      const dt = Math.max(0, Math.min(0.05, (ts - last) / 1000)) * (slow ? 0.4 : 1);
      last = ts;
      setT((v) => Math.min(end.t, v + dt));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, slow, end.t]);

  useEffect(() => {
    if (done) setPlaying(false);
  }, [done]);

  const launch = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (done) setT(0);
    if (prefersReducedMotion()) setT(end.t);
    else setPlaying(true);
  };

  const reset = () => {
    setPlaying(false);
    setT(0);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const { ctx, width, height } = fitCanvas(canvas);
      const ball = sampleAt(flight, t);
      const allRuns = [flight, ideal, ...past];
      const xMax = Math.max(20, Math.max(...allRuns.map((r) => r[r.length - 1].x)) * 1.1);
      const yMax = Math.max(20, Math.max(...allRuns.map((r) => maxHeight(r))) * 1.1);
      const left = 48;
      const right = 20;
      const top = 24;
      const bottom = 32;
      const scale = Math.min((width - left - right) / xMax, (height - top - bottom) / yMax);
      // Wadah yang lebih pendek dari padding membuat skala <= 0 dan loop grid tak berujung.
      if (!Number.isFinite(scale) || scale <= 0) return;
      const originX = left;
      const originY = height - bottom;
      const px = (x: number) => originX + x * scale;
      const py = (y: number) => originY - y * scale;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 1;
      ctx.strokeStyle = STAGE.grid;
      const step = niceStep(72 / scale);
      ctx.font = '500 11px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      for (let x = 0; px(x) <= width - right; x += step) {
        tracePath(ctx, [{ x, y: 0 }, { x, y: (py(0) - top) / scale }], px, py);
        ctx.fillStyle = STAGE.text;
        ctx.fillText(`${x}`, px(x), originY + 18);
      }
      ctx.textAlign = "right";
      for (let y = step; py(y) >= top; y += step) {
        tracePath(ctx, [{ x: 0, y }, { x: xMax, y }], px, py);
        ctx.fillStyle = STAGE.text;
        ctx.fillText(`${y}`, originX - 8, py(y) + 4);
      }

      ctx.strokeStyle = STAGE.axis;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(originX - 12, originY);
      ctx.lineTo(width - 12, originY);
      ctx.stroke();

      past.forEach((run) => {
        ctx.save();
        ctx.globalAlpha = 0.45;
        ctx.strokeStyle = STAGE.axis;
        ctx.lineWidth = 1.5;
        tracePath(ctx, run, px, py);
        ctx.restore();
      });

      if (p.drag) {
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = STAGE.warm;
        ctx.lineWidth = 2;
        tracePath(ctx, ideal, px, py);
        ctx.setLineDash([]);
      }

      const traced = [...flight.filter((s) => s.t <= t), ball];
      ctx.strokeStyle = STAGE.truth;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      tracePath(ctx, traced, px, py);

      const rad = (p.angle * Math.PI) / 180;
      ctx.strokeStyle = STAGE.axis;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(originX + Math.cos(rad) * 26, originY - Math.sin(rad) * 26);
      ctx.stroke();
      ctx.fillStyle = STAGE.text;
      ctx.beginPath();
      ctx.arc(originX, originY, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = STAGE.chalk;
      ctx.beginPath();
      ctx.arc(px(ball.x), py(ball.y), 6, 0, Math.PI * 2);
      ctx.fill();

      if (showVectors) {
        const vScale = 1.1;
        drawArrow(
          ctx,
          px(ball.x),
          py(ball.y),
          px(ball.x) + ball.vx * vScale,
          py(ball.y) - ball.vy * vScale,
          STAGE.truth,
        );
        const gLen = Math.min(48, Math.max(14, g * 2));
        drawArrow(ctx, px(ball.x), py(ball.y), px(ball.x), py(ball.y) + gLen, STAGE.warm);
      }
    };

    drawRef.current = draw;
    draw();
  }, [flight, ideal, past, t, p, showVectors, g]);

  // Resize dipisah dari effect gambar: kalau digabung, ResizeObserver dibuat
  // ulang setiap kali `t` berubah (60x/detik selama animasi).
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => drawRef.current());
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const copyExperimentLink = async () => {
    const q = new URLSearchParams({
      v: String(p.speed),
      a: String(p.angle),
      m: String(p.mass),
      env: p.env,
    });
    if (p.drag) q.set("drag", "1");
    const url = `${location.origin}/laboratory/?${q.toString()}#physics-playground`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Tautan percobaan disalin.");
    } catch {
      toast.error("Gagal menyalin tautan percobaan.");
    }
  };

  const downloadCsv = () => {
    const rows = ["t,x,y,vx,vy"];
    const lastIdx = flight.length - 1;
    flight.forEach((s, i) => {
      if (i % 8 === 0 || i === lastIdx) {
        rows.push(`${s.t.toFixed(4)},${s.x.toFixed(4)},${s.y.toFixed(4)},${s.vx.toFixed(4)},${s.vy.toFixed(4)}`);
      }
    });
    const blob = new Blob([`${rows.join("\n")}\n`], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `proyektil-${p.env}-v${p.speed}-a${p.angle}.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const getInsight = () => {
    if (p.drag) {
      return {
        title: "Dinamika aerodinamika dan hambatan udara",
        text: "Dengan hambatan udara aktif, lintasan proyektil tidak lagi simetris (bukan parabola murni). Sudut terjauh turun di bawah 45°.",
      };
    }
    if (p.env === "moon") {
      return {
        title: "Pengaruh gravitasi rendah (Bulan: 1.62 m/s²)",
        text: "Dengan gravitasi hanya sekitar 1/6 Bumi, proyektil memerlukan waktu jauh lebih lama untuk melambat secara vertikal, sehingga jangkauan dan tinggi maksimumnya meningkat sekitar 6 kali lipat.",
      };
    }
    if (p.mass > 10) {
      return {
        title: "Membantah miskonsepsi massa Aristotelian",
        text: "Saat hambatan udara mati, mengubah massa proyektil tidak mengubah jarak atau waktu tempuh. Di ruang hampa, percepatan gravitasi tidak bergantung pada massa.",
      };
    }
    if (p.angle === 45) {
      return {
        title: "Kondisi jangkauan maksimum (sudut 45°)",
        text: "Pada ruang hampa di medan datar, sudut 45° menghasilkan jangkauan terjauh karena sin(2θ) mencapai nilai maksimum 1,0.",
      };
    }
    return {
      title: "Prinsip independensi gerak horizontal dan vertikal",
      text: "Gerak parabola adalah perpaduan GLB (kecepatan horizontal konstan) dan GLBB vertikal (dipengaruhi percepatan gravitasi g). Keduanya independen satu sama lain.",
    };
  };

  const insight = getInsight();
  const launchLabel = playing ? "Jeda" : done ? "Luncurkan lagi" : t > 0 ? "Lanjut" : "Luncurkan";

  return (
    <section id="physics-playground" className="section-padding border-y border-border/60 bg-muted/30">
      <div className="container-max">
        <FadeIn>
          <h2 className="h-display text-3xl text-foreground sm:text-4xl">Lab proyektil</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Ubah satu besaran, luncurkan, lalu bandingkan. Lintasan sebelumnya tetap terlihat.
          </p>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border" style={{ background: STAGE.bg }}>
              <canvas
                ref={canvasRef}
                role="img"
                aria-label={`Papan simulasi di ${ENVIRONMENTS[p.env].name}: kecepatan ${p.speed} meter per detik, sudut ${p.angle} derajat, massa ${p.mass} kilogram, hambatan udara ${p.drag ? "aktif" : "mati"}. Waktu ${now.t.toFixed(2)} detik, posisi ${now.x.toFixed(1)} meter dan ${now.y.toFixed(1)} meter, jarak akhir ${end.x.toFixed(1)} meter.`}
                className="block h-[320px] w-full sm:h-[420px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-sm" style={{ background: STAGE.truth }} aria-hidden="true" />
                Lintasan sekarang
              </span>
              {p.drag && (
                <span className="flex items-center gap-2">
                  <span className="size-3 rounded-sm border-2 border-dashed" style={{ borderColor: STAGE.warm }} aria-hidden="true" />
                  Tanpa hambatan udara
                </span>
              )}
              {past.length > 0 && (
                <span className="flex items-center gap-2">
                  <span className="size-3 rounded-sm" style={{ background: STAGE.axis }} aria-hidden="true" />
                  Percobaan sebelumnya ({past.length})
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs tabular-nums text-foreground">
              <span>t = {now.t.toFixed(2)} s</span>
              <span>x = {now.x.toFixed(1)} m</span>
              <span>y = {now.y.toFixed(1)} m</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={launch} className="h-11 rounded-xl">
                {playing ? <Pause /> : <Play />}
                {launchLabel}
              </Button>
              <Button variant="outline" onClick={reset} className="h-11 rounded-xl hover:bg-muted hover:text-foreground">
                <RotateCcw />
                Reset
              </Button>
              <Button
                variant="outline"
                aria-pressed={showVectors}
                onClick={() => setShowVectors((v) => !v)}
                className={cn("h-11 rounded-xl hover:bg-muted hover:text-foreground", showVectors && "bg-muted")}
              >
                <Eye />
                Vektor
              </Button>
              <Button
                variant="outline"
                aria-pressed={slow}
                onClick={() => setSlow((v) => !v)}
                className={cn("h-11 rounded-xl hover:bg-muted hover:text-foreground", slow && "bg-muted")}
              >
                <Gauge />
                Slow Motion (0.4x)
              </Button>
              {past.length > 0 && (
                <Button
                  variant="outline"
                  onClick={() => setPast([])}
                  className="h-11 rounded-xl hover:bg-muted hover:text-foreground"
                >
                  <Trash2 />
                  Hapus pembanding
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => { void copyExperimentLink(); }} className="h-11 hover:bg-muted hover:text-foreground">
                <Link2 />
                Salin tautan percobaan
              </Button>
              <Button variant="ghost" size="sm" onClick={downloadCsv} className="h-11 hover:bg-muted hover:text-foreground">
                <Download />
                Unduh CSV
              </Button>
            </div>

            <div className="rounded-2xl border bg-card p-5">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-xs font-semibold text-muted-foreground">
                    <th scope="col" className="pb-2 font-semibold">Besaran</th>
                    <th scope="col" className="pb-2 text-right font-semibold">Simulasi</th>
                    <th scope="col" className="pb-2 text-right font-semibold">Vakum</th>
                  </tr>
                </thead>
                <tbody className="font-mono tabular-nums">
                  <tr>
                    <td className="py-1.5 text-muted-foreground">Tinggi maks</td>
                    <td className="py-1.5 text-right">{simMaxH.toFixed(1)} m</td>
                    <td className="py-1.5 text-right">{idealMaxH.toFixed(1)} m</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-muted-foreground">Jarak</td>
                    <td className="py-1.5 text-right">{end.x.toFixed(1)} m</td>
                    <td className="py-1.5 text-right">{idealEnd.x.toFixed(1)} m</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 text-muted-foreground">Waktu</td>
                    <td className="py-1.5 text-right">{end.t.toFixed(2)} s</td>
                    <td className="py-1.5 text-right">{idealEnd.t.toFixed(2)} s</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border bg-card p-5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                <Lightbulb className="size-5 text-accent-text" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-foreground">{insight.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{insight.text}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="speed" className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Gauge className="size-4 text-muted-foreground" aria-hidden="true" />
                Kecepatan awal
              </label>
              <input
                id="speed"
                type="range"
                min={10}
                max={60}
                step={1}
                value={p.speed}
                onChange={(e) => change({ speed: Number(e.target.value) })}
                aria-label="Kecepatan awal"
                aria-valuetext={`${p.speed} meter per detik`}
                className="w-full accent-accent"
              />
              <span className="font-mono text-xs tabular-nums text-muted-foreground">{p.speed} m/s</span>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="angle" className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Compass className="size-4 text-muted-foreground" aria-hidden="true" />
                Sudut elevasi
              </label>
              <input
                id="angle"
                type="range"
                min={15}
                max={85}
                step={1}
                value={p.angle}
                onChange={(e) => change({ angle: Number(e.target.value) })}
                aria-label="Sudut elevasi"
                aria-valuetext={`${p.angle} derajat`}
                className="w-full accent-accent"
              />
              <span className="font-mono text-xs tabular-nums text-muted-foreground">{p.angle}°</span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Globe2 className="size-4 text-muted-foreground" aria-hidden="true" />
                Lingkungan
              </span>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(ENVIRONMENTS) as EnvKey[]).map((key) => {
                  const env = ENVIRONMENTS[key];
                  const Icon = getIcon(env.icon);
                  return (
                    <Button
                      key={key}
                      variant="outline"
                      size="sm"
                      aria-pressed={p.env === key}
                      onClick={() => p.env !== key && change({ env: key })}
                      className={cn(
                        "h-11 rounded-xl hover:bg-muted hover:text-foreground",
                        p.env === key && "border-primary bg-muted text-foreground",
                      )}
                    >
                      <Icon />
                      {env.name}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="mass" className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Scale className="size-4 text-muted-foreground" aria-hidden="true" />
                Massa proyektil
              </label>
              <input
                id="mass"
                type="range"
                min={1}
                max={20}
                step={1}
                value={p.mass}
                onChange={(e) => change({ mass: Number(e.target.value) })}
                aria-label="Massa proyektil"
                aria-valuetext={`${p.mass} kilogram`}
                className="w-full accent-accent"
              />
              <span className="font-mono text-xs tabular-nums text-muted-foreground">{p.mass} kg</span>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl border bg-card p-4">
              <span className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Wind className="size-4 text-muted-foreground" aria-hidden="true" />
                Hambatan Udara
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={p.drag}
                aria-label="Hambatan Udara"
                onClick={() => change({ drag: !p.drag })}
                className="-my-2 flex size-11 items-center rounded-lg"
              >
                <span
                  className={cn(
                    "flex h-6 w-11 items-center rounded-full border px-0.5 transition-colors",
                    p.drag ? "border-primary bg-primary" : "border-border bg-muted",
                  )}
                >
                  <span className={cn("size-[18px] rounded-full bg-background transition-transform", p.drag && "translate-x-5")} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
