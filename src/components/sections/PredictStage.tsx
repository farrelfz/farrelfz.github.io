import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { diagnosePath, sampleAt, simulateLaunch, type Diagnosis, type PathShape, type Point } from "@/lib/physics";
import { STAGE, fitCanvas, prefersReducedMotion, tracePath } from "@/lib/stage";

const HEIGHT = 20;
const SPEED = 15;
const VIEW_W = 42;
const VIEW_H = 26;

const TRUTH = simulateLaunch({ speed: SPEED, angle: 0, g: 9.8, mass: 1, drag: false, height: HEIGHT });
const LANDING = TRUTH[TRUTH.length - 1];

const PRESETS: { label: string; path: Point[] }[] = [
  { label: "Lurus, lalu jatuh", path: [{ x: 0, y: HEIGHT }, { x: 24, y: HEIGHT }, { x: 25, y: 0 }] },
  { label: "Garis miring", path: [{ x: 0, y: HEIGHT }, { x: 26, y: 0 }] },
  {
    label: "Melengkung sejak awal",
    path: Array.from({ length: 25 }, (_, i) => ({ x: (i / 24) * 27, y: HEIGHT * (1 - (i / 24) ** 2) })),
  },
];

const EXPLAIN: Record<PathShape, { title: string; text: string }> = {
  parabola: {
    title: "Tepat, ini parabola",
    text: "Kecepatan mendatarnya tetap, sementara gravitasi menambah kecepatan ke bawah sejak bola lepas dari tepi. Gabungan keduanya melengkung dari titik pertama.",
  },
  impetus: {
    title: "Ini miskonsepsi impetus",
    text: "Tebakanmu menganggap bola menyimpan dorongan yang harus habis dulu sebelum jatuh. Banyak orang berpikir begitu, termasuk ilmuwan abad pertengahan. Padahal gravitasi bekerja sejak bola lepas dari tepi.",
  },
  diagonal: {
    title: "Garis lurus berarti jatuh dengan laju tetap",
    text: "Lintasan miring hanya terjadi bila kecepatan jatuhnya tidak bertambah. Gravitasi terus mempercepat bola ke bawah, jadi lintasannya makin curam.",
  },
  drop: {
    title: "Kecepatan mendatarnya hilang ke mana?",
    text: "Tebakanmu membuat bola langsung jatuh di dekat tepi. Tidak ada gaya mendatar yang menghentikannya, jadi bola tetap maju 15 meter setiap detik sambil jatuh.",
  },
  rising: {
    title: "Bola tidak sempat naik",
    text: "Bola lepas dalam arah mendatar dan satu-satunya gaya padanya mengarah ke bawah. Tanpa dorongan ke atas, ketinggiannya hanya bisa berkurang.",
  },
  incomplete: {
    title: "Garisnya belum sampai tanah",
    text: "Gambar terus sampai menyentuh garis tanah, lalu lepaskan.",
  },
};

const metres = (v: number) => `${Math.abs(v).toLocaleString("id-ID", { maximumFractionDigits: 1 })} m`;

/** Predict–Observe–Explain: pengunjung menebak lintasan, mesin fisika mengujinya, lalu tebakannya dijelaskan. */
export function PredictStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [path, setPath] = useState<Point[]>([]);
  // Goresan aktif disimpan di ref: onPointerUp tidak boleh membaca state yang
  // masih mengantre dari onPointerMove (goresan cepat bisa kehilangan titik akhir).
  const pathRef = useRef<Point[]>([]);
  const activePointer = useRef<number | null>(null);
  const [result, setResult] = useState<Diagnosis | null>(null);
  const [t, setT] = useState<number | null>(null);

  const observing = t !== null;
  const done = observing && t >= LANDING.t;

  const view = useCallback((width: number, height: number) => {
    const left = Math.max(48, width * 0.14);
    const scale = Math.min((width - left - 16) / VIEW_W, (height - 40) / VIEW_H);
    const ground = height - 32;
    return {
      scale,
      px: (x: number) => left + x * scale,
      py: (y: number) => ground - y * scale,
      toWorld: (cx: number, cy: number): Point => ({
        x: Math.max(0, (cx - left) / scale),
        y: Math.max(0, (ground - cy) / scale),
      }),
    };
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { ctx, width, height } = fitCanvas(canvas);
    const { px, py, scale } = view(width, height);
    // Wadah yang sangat pendek membuat skala negatif dan loop grid tak berujung.
    if (!Number.isFinite(scale) || scale <= 0) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.lineWidth = 1;
    ctx.strokeStyle = STAGE.grid;
    for (let x = 0; px(x) < width; x += 5) tracePath(ctx, [{ x, y: 0 }, { x, y: 100 }], px, py);
    for (let y = 5; py(y) > 0; y += 5) tracePath(ctx, [{ x: 0, y }, { x: 200, y }], px, py);

    ctx.fillStyle = STAGE.text;
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    for (let x = 0; px(x) < width - 20; x += 10) ctx.fillText(x ? `${x} m` : "0", px(x), py(0) + 20);

    ctx.fillStyle = "rgba(159,176,234,0.16)";
    ctx.fillRect(0, py(HEIGHT), px(0), py(0) - py(HEIGHT));
    ctx.strokeStyle = STAGE.axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, py(HEIGHT));
    ctx.lineTo(px(0), py(HEIGHT));
    ctx.lineTo(px(0), py(0));
    ctx.lineTo(width, py(0));
    ctx.stroke();
    ctx.save();
    ctx.translate(px(0) - 12, py(HEIGHT / 2));
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = STAGE.text;
    ctx.fillText(`${HEIGHT} m`, 0, 0);
    ctx.restore();

    if (path.length > 1) {
      ctx.strokeStyle = STAGE.chalk;
      ctx.lineWidth = 3;
      ctx.setLineDash([2, 9]);
      tracePath(ctx, path, px, py);
      ctx.setLineDash([]);
    }

    const ball = observing ? sampleAt(TRUTH, t) : TRUTH[0];
    if (observing) {
      ctx.strokeStyle = STAGE.truth;
      ctx.lineWidth = 4;
      tracePath(ctx, [...TRUTH.filter((s) => s.t <= t), ball], px, py);
    } else if (path.length === 0) {
      const y = py(HEIGHT) - 9;
      ctx.strokeStyle = STAGE.truth;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(px(0) + 14, y);
      ctx.lineTo(px(0) + 62, y);
      ctx.moveTo(px(0) + 54, y - 6);
      ctx.lineTo(px(0) + 62, y);
      ctx.lineTo(px(0) + 54, y + 6);
      ctx.stroke();
      ctx.fillStyle = STAGE.truth;
      ctx.textAlign = "left";
      ctx.fillText(`${SPEED} m/s`, px(0) + 70, y + 4);
    }
    ctx.fillStyle = STAGE.chalk;
    ctx.beginPath();
    ctx.arc(px(ball.x), py(ball.y) - 9, 9, 0, Math.PI * 2);
    ctx.fill();
  }, [observing, path, t, view]);

  useEffect(() => {
    draw();
    const observer = new ResizeObserver(draw);
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [draw]);

  const running = observing && !done;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      setT((v) => (v === null ? v : v + dt));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const reset = () => {
    activePointer.current = null;
    pathRef.current = [];
    setPath([]);
    setResult(null);
    setT(null);
  };

  const submit = (guess: Point[]) => {
    const diagnosis = diagnosePath(guess, TRUTH, HEIGHT);
    pathRef.current = guess;
    setPath(guess);
    setResult(diagnosis);
    if (diagnosis.shape !== "incomplete") setT(prefersReducedMotion() ? LANDING.t : 0);
  };

  const pointAt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const { scale, toWorld } = view(box.width, box.height);
    if (!Number.isFinite(scale) || scale <= 0) return { x: 0, y: HEIGHT };
    return toWorld(e.clientX - box.left, e.clientY - box.top);
  };

  const message = useMemo(() => {
    if (!result) return null;
    if (result.shape === "incomplete") return EXPLAIN.incomplete;
    return done ? EXPLAIN[result.shape] : null;
  }, [result, done]);

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl" style={{ background: STAGE.bg }}>
        <p className="px-5 pt-5 text-base font-semibold leading-snug sm:px-6 sm:text-lg" style={{ color: STAGE.chalk }}>
          Bola meluncur mendatar dari tepi. Gambar lintasannya sampai ke tanah.
        </p>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`Tepi setinggi ${HEIGHT} meter dengan bola yang bergerak mendatar ${SPEED} meter per detik. Gambar tebakan lintasannya, atau pakai tombol tebakan di bawah.`}
          className="block h-[300px] w-full cursor-crosshair touch-none sm:h-[400px]"
          onPointerDown={(e) => {
            if (running) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            reset();
            activePointer.current = e.pointerId;
            const start = [{ x: 0, y: HEIGHT }, pointAt(e)];
            pathRef.current = start;
            setPath(start);
          }}
          onPointerMove={(e) => {
            if (activePointer.current !== e.pointerId) return;
            const next = [...pathRef.current, pointAt(e)];
            pathRef.current = next;
            setPath(next);
          }}
          onPointerUp={(e) => {
            if (activePointer.current !== e.pointerId) return;
            activePointer.current = null;
            submit(pathRef.current);
          }}
          onPointerCancel={(e) => {
            if (activePointer.current !== e.pointerId) return;
            reset();
          }}
        />
      </div>

      <div className="min-h-36 sm:min-h-32" aria-live="polite">
        {message ? (
          <div className="flex flex-col gap-2">
            <h2 className="text-lg font-bold text-foreground">{message.title}</h2>
            <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">{message.text}</p>
            {result && done && (
              <p className="font-mono text-xs text-foreground">
                Selisih rata-rata {metres(result.meanError)}, titik jatuh meleset {metres(result.landingError)}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button size="sm" variant="outline" className="h-11 hover:bg-muted hover:text-foreground" onClick={reset}>
                <RotateCcw /> Tebak lagi
              </Button>
              <Button asChild size="sm" variant="link" className="h-11 text-accent-text">
                <Link to="/laboratory">Lanjut ke lab</Link>
              </Button>
            </div>
          </div>
        ) : (
          !observing && (
            <div className="flex flex-col gap-2">
              <p className="text-sm text-muted-foreground">Atau pilih tebakanmu:</p>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <Button key={p.label} variant="outline" className="h-11 hover:bg-muted hover:text-foreground" onClick={() => submit(p.path)}>
                    {p.label}
                  </Button>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
