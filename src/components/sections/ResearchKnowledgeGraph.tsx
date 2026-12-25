import { useRef, useEffect, useState, useCallback } from "react";
import { m, AnimatePresence } from "framer-motion";
import { FadeIn } from "@/components/ui/AnimationPrimitives";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sparkles, ExternalLink, RefreshCw } from "lucide-react";

interface Node {
  id: string;
  label: string;
  category: "Inti" | "Bidang" | "Lingkungan" | "Alat" | "Platform" | "Metode";
  color: string;
  radius: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  description: string;
  metric?: string;
  link?: string;
}

interface Edge {
  source: string;
  target: string;
  label?: string;
}

const INITIAL_NODES: Node[] = [
  {
    id: "center",
    label: "Farrel Dava",
    category: "Inti",
    color: "#0284c7",
    radius: 28,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    description: "Peneliti pendidikan fisika dan pengembang EdTech di Universitas Negeri Jakarta.",
  },
  {
    id: "per",
    label: "Pendidikan Fisika",
    category: "Bidang",
    color: "#0e7490",
    radius: 22,
    x: -140,
    y: -80,
    vx: 0,
    vy: 0,
    description: "Fondasi domain pedagogi: diagnosis miskonsepsi, teori perubahan konseptual, dan inkuiri terbimbing.",
  },
  {
    id: "edtech",
    label: "Teknologi Pendidikan",
    category: "Lingkungan",
    color: "#3b82f6",
    radius: 22,
    x: 140,
    y: -80,
    vx: 0,
    vy: 0,
    description: "Lingkungan belajar interaktif: simulasi di browser, arena evaluasi, dan alur Predict-Observe-Explain.",
  },
  {
    id: "ai",
    label: "AI & Riset Komputasional",
    category: "Alat",
    color: "#8b5cf6",
    radius: 22,
    x: 0,
    y: 150,
    vx: 0,
    vy: 0,
    description: "Perangkat analisis komputasional: ekstraksi NLP, knowledge graph OpenAlex, dan pemodelan graf untuk riset pendidikan fisika.",
    metric: "Pipeline NLP + OpenAlex",
  },
  {
    id: "conceptra",
    label: "Conceptra",
    category: "Platform",
    color: "#0891b2",
    radius: 17,
    x: -240,
    y: -140,
    vx: 0,
    vy: 0,
    description: "Observatorium miskonsepsi fisika Indonesia yang memetakan 17.755 artikel riset.",
    metric: "1.002 varian miskonsepsi",
    link: "https://github.com/farrelfz/conceptra",
  },
  {
    id: "physion",
    label: "PHYSION",
    category: "Platform",
    color: "#2563eb",
    radius: 17,
    x: 240,
    y: -140,
    vx: 0,
    vy: 0,
    description: "Asisten riset RAG: menjawab pertanyaan pendidikan fisika dari korpus OpenAlex dan menunjuk DOI sumber.",
    metric: "23.957 artikel",
    link: "https://github.com/farrelfz/Physion",
  },
  {
    id: "indobert",
    label: "Analitik Wacana IndoBERT",
    category: "Metode",
    color: "#7c3aed",
    radius: 17,
    x: 170,
    y: 130,
    vx: 0,
    vy: 0,
    description: "Studi komputasional terhadap komentar sains YouTube: pipeline analisis diskursus ilmiah berbasis NLP untuk mengungkap pola rasa ingin tahu, miskonsepsi, dan penalaran informal publik.",
    metric: "202.429 komentar",
    link: "https://github.com/farrelfz/kok-bisa-physics-discourse-analytics",
  },
  {
    id: "scaffolding",
    label: "Pembinaan KIR/OPSI",
    category: "Metode",
    color: "#f59e0b",
    radius: 16,
    x: -220,
    y: 40,
    vx: 0,
    vy: 0,
    description: "Pelatihan riset siswa di empat sekolah Jakarta, selaras standar Olimpiade Penelitian Siswa Indonesia (OPSI).",
    metric: "4 sekolah",
  },
  {
    id: "jams",
    label: "Risenologi JAMS",
    category: "Platform",
    color: "#0284c7",
    radius: 16,
    x: 220,
    y: 30,
    vx: 0,
    vy: 0,
    description: "Sistem otomasi manajemen editorial jurnal mahasiswa dengan metrik kesiapan akreditasi Sinta/Arjuna.",
    metric: "Otomasi alur kerja",
    link: "https://github.com/farrelfz/Risenologi-JAMS",
  },
  {
    id: "fisikaseru",
    label: "FisikaSeru",
    category: "Platform",
    color: "#0d9488",
    radius: 18,
    x: 150,
    y: -200,
    vx: 0,
    vy: 0,
    description: "Laboratorium dan platform belajar fisika SMA dengan diagnosis miskonsepsi, arena, dan studio instrumen guru.",
    metric: "4 lab, 29 topik",
    link: "https://fisikaseru.com",
  },
  {
    id: "arena",
    label: "ArenaFisikaSeru",
    category: "Platform",
    color: "#0891b2",
    radius: 16,
    x: 20,
    y: -190,
    vx: 0,
    vy: 0,
    description: "Arena evaluasi kompetitif untuk siswa SMAN 78 Jakarta.",
    metric: "Kelas X sampai XII",
    link: "https://github.com/farrelfz/ArenaFisikaseru",
  },
];

const EDGES: Edge[] = [
  { source: "center", target: "per" },
  { source: "center", target: "edtech" },
  { source: "center", target: "ai" },
  { source: "per", target: "conceptra" },
  { source: "per", target: "scaffolding" },
  { source: "ai", target: "physion" },
  { source: "edtech", target: "jams" },
  { source: "ai", target: "conceptra" },
  { source: "ai", target: "indobert" },
  { source: "conceptra", target: "physion" },
  { source: "edtech", target: "arena" },
  { source: "edtech", target: "fisikaseru" },
  { source: "per", target: "fisikaseru" },
];

const getScale = (width: number, height: number) => {
  const k = Math.min(1, width / 640, height / 520);
  return { k, rk: Math.max(0.7, k) };
};

export function ResearchKnowledgeGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Nodes live in a ref: the physics/relaxation loop mutates them 60x/sec and
  // must not trigger React renders (which previously re-ran this effect every
  // frame, tearing down and recreating the rAF loop).
  const nodesRef = useRef<Node[]>(INITIAL_NODES);
  const [selectedNode, setSelectedNode] = useState<Node>(INITIAL_NODES[0]);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);
  const draggedNodeRef = useRef<Node | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const drawRef = useRef<() => void>(() => {});

  // Initialize canvas coordinates around center
  const initPositions = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    const cx = width / 2;
    const cy = height / 2;
    const { k } = getScale(width, height);

    nodesRef.current = INITIAL_NODES.map((n) => ({
      ...n,
      x: cx + n.x * k,
      y: cy + n.y * k,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));
    drawRef.current();
  }, []);

  // Render network loop. Depends only on selection/hover (which change rarely),
  // so the loop is stable instead of re-subscribing every frame.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let running = false;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.clearRect(0, 0, width, height);
      const fg = getComputedStyle(canvas).color;
      const { rk } = getScale(width, height);
      const nodes = nodesRef.current;

      // 1. Draw Edges
      EDGES.forEach((edge) => {
        const sNode = nodes.find((n) => n.id === edge.source);
        const tNode = nodes.find((n) => n.id === edge.target);
        if (!sNode || !tNode) return;

        const isHighlighted =
          (selectedNode && (selectedNode.id === sNode.id || selectedNode.id === tNode.id)) ||
          (hoveredNode && (hoveredNode.id === sNode.id || hoveredNode.id === tNode.id));

        ctx.strokeStyle = isHighlighted ? "rgba(56, 189, 248, 0.7)" : "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = isHighlighted ? 2.5 : 1.2;

        ctx.beginPath();
        ctx.moveTo(sNode.x, sNode.y);
        ctx.lineTo(tNode.x, tNode.y);
        ctx.stroke();

        // Pulsing energy particle along edge
        if (isHighlighted) {
          const tProgress = (Date.now() % 2000) / 2000;
          const px = sNode.x + (tNode.x - sNode.x) * tProgress;
          const py = sNode.y + (tNode.y - sNode.y) * tProgress;
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 2. Draw Nodes
      nodes.forEach((node) => {
        const isSelected = selectedNode && selectedNode.id === node.id;
        const isHovered = hoveredNode && hoveredNode.id === node.id;
        const r = node.radius * rk;

        // Outer Aura
        if (isSelected || isHovered) {
          const grad = ctx.createRadialGradient(node.x, node.y, r, node.x, node.y, r + 14);
          grad.addColorStop(0, `${node.color}66`);
          grad.addColorStop(1, `${node.color}00`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 14, 0, Math.PI * 2);
          ctx.fill();
        }

        // Node Body
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Inner highlight
        ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Node Label
        ctx.fillStyle = fg;
        ctx.font = isSelected || isHovered ? "bold 11px Inter, sans-serif" : "500 10px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(node.label, node.x, node.y + r + 14);
      });
    };

    drawRef.current = draw;

    // Ganti tema mengubah warna label; di mode reduced motion tidak ada loop rAF,
    // jadi gambar sekali saat kelas `.dark` pada <html> berubah.
    const themeObserver = new MutationObserver(() => drawRef.current());
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });

    // One physics tick: spring relaxation toward each node's home anchor.
    const step = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      const cx = width / 2;
      const cy = height / 2;
      const { k } = getScale(width, height);
      nodesRef.current = nodesRef.current.map((node) => {
        if (draggedNodeRef.current && draggedNodeRef.current.id === node.id) return node;
        const original = INITIAL_NODES.find((on) => on.id === node.id);
        const homeX = cx + (original ? original.x * k : 0);
        const homeY = cy + (original ? original.y * k : 0);
        const kSpring = 0.015;
        const fx = (homeX - node.x) * kSpring;
        const fy = (homeY - node.y) * kSpring;
        const damping = 0.88;
        const newVx = (node.vx + fx) * damping;
        const newVy = (node.vy + fy) * damping;
        return { ...node, x: node.x + newVx, y: node.y + newVy, vx: newVx, vy: newVy };
      });
    };

    const render = () => {
      if (running) step();
      draw();
      if (running) animFrameRef.current = requestAnimationFrame(render);
    };

    // Respect reduced motion: draw one static frame, no rAF loop.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw();
      return () => themeObserver.disconnect();
    }

    // Only animate while the graph is on screen.
    const start = () => {
      if (running) return;
      running = true;
      render();
    };
    const stop = () => {
      running = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 }
    );
    io.observe(canvas);
    start();

    return () => {
      io.disconnect();
      themeObserver.disconnect();
      stop();
    };
  }, [selectedNode, hoveredNode]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext("2d");
      // resetTransform before scaling so repeated resizes don't compound DPR.
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initPositions();
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [initPositions]);

  // Pointer (mouse & touch) drag interactions
  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const findNodeAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    const width = canvas ? canvas.getBoundingClientRect().width : 640;
    const height = canvas ? canvas.getBoundingClientRect().height : 480;
    const { rk } = getScale(width, height);
    return nodesRef.current.find((n) => Math.hypot(n.x - x, n.y - y) <= n.radius * rk + 14);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = getCanvasCoords(e);
    const clicked = findNodeAt(x, y);
    if (clicked) {
      e.currentTarget.setPointerCapture(e.pointerId);
      draggedNodeRef.current = clicked;
      setSelectedNode(clicked);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const { x, y } = getCanvasCoords(e);
    if (draggedNodeRef.current) {
      const draggedId = draggedNodeRef.current.id;
      const updated = nodesRef.current.map((n) =>
        n.id === draggedId ? { ...n, x, y, vx: 0, vy: 0 } : n
      );
      nodesRef.current = updated;
      draggedNodeRef.current = updated.find((n) => n.id === draggedId) || null;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        drawRef.current();
      }
    } else {
      setHoveredNode(findNodeAt(x, y) || null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    draggedNodeRef.current = null;
  };

  return (
    <section className="section-padding bg-background border-t border-border/60 relative overflow-hidden">
      <div className="container-max">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <FadeIn delay={0.1}>
              <h2 className="h-display text-3xl sm:text-4xl text-foreground mt-2 mb-2">
                Peta <span className="text-accent-text">riset</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
                Peta interaktif hubungan konseptual antara pedagogi fisika, teknologi pendidikan, dan kecerdasan buatan. Klik atau geser simpul untuk menjelajah keterkaitan riset.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Canvas & Node Detail Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Visual Graph Viewport */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            <div className="relative rounded-2xl overflow-hidden border bg-card/60 h-[420px] sm:h-[480px]">
              <canvas
                ref={canvasRef}
                role="img"
                aria-label="Peta hubungan riset dan proyek. Pakai tombol simpul di bawah untuk membaca detailnya."
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="w-full h-full block cursor-grab active:cursor-grabbing text-foreground touch-none"
              />

              {/* Instruction Overlay */}
              <div className="absolute bottom-4 left-4 pointer-events-none text-[11px] text-muted-foreground font-mono bg-card/80 backdrop-blur-md px-3 py-1.5 rounded-xl border">
                Tip: Klik simpul untuk melihat detail atau geser untuk reorganisasi posisi.
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={initPositions}
                className="absolute top-4 right-4 rounded-xl border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                title="Reset Posisi Simpul"
              >
                <RefreshCw />
              </Button>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih simpul riset">
              {INITIAL_NODES.map((node) => {
                const isActive = selectedNode.id === node.id;
                return (
                  <Button
                    key={node.id}
                    variant="outline"
                    size="sm"
                    aria-pressed={isActive}
                    onClick={() => setSelectedNode(node)}
                    className={cn(
                      "h-11 rounded-lg",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
                        : "hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {node.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Node Inspector Panel */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <m.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="p-6 rounded-2xl border bg-card flex flex-col h-full"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="size-3 rounded-full"
                    style={{ backgroundColor: selectedNode.color }}
                  />
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-muted border text-foreground/70">
                    {selectedNode.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2 leading-snug">
                  {selectedNode.label}
                </h3>

                {selectedNode.metric && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-primary/10 text-primary border border-primary/20 text-xs font-semibold w-fit mb-4">
                    <Sparkles size={12} />
                    {selectedNode.metric}
                  </div>
                )}

                <p className="text-xs text-muted-foreground leading-relaxed mb-6 flex-1">
                  {selectedNode.description}
                </p>

                {selectedNode.link && (
                  <a
                    href={selectedNode.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold bg-primary text-primary-foreground shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Buka proyek</span>
                    <ExternalLink size={14} />
                  </a>
                )}
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
