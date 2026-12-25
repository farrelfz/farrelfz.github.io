import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Code2, FileText, Search, SunMoon } from "lucide-react";
import { toggleTheme } from "@/hooks/useTheme";

interface Vitals {
  lcp?: number;
  cls?: number;
  js?: number;
}

function useVitals(): Vitals {
  const [v, setV] = useState<Vitals>({});
  useEffect(() => {
    const observers: PerformanceObserver[] = [];
    const hasPO = typeof PerformanceObserver !== "undefined";
    const supportedTypes = hasPO ? PerformanceObserver.supportedEntryTypes : undefined;
    const watch = (type: string, cb: (entries: PerformanceEntry[]) => void) => {
      if (!hasPO || !supportedTypes?.includes(type)) return;
      const o = new PerformanceObserver((list) => cb(list.getEntries()));
      o.observe({ type, buffered: true });
      observers.push(o);
    };
    watch("largest-contentful-paint", (e) => setV((old) => ({ ...old, lcp: e[e.length - 1].startTime })));
    let cls = 0;
    setV((old) => ({ ...old, cls: supportedTypes?.includes("layout-shift") ? 0 : undefined }));
    watch("layout-shift", (entries) => {
      for (const e of entries as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
        if (!e.hadRecentInput) cls += e.value;
      }
      setV((old) => ({ ...old, cls }));
    });
    const js = () =>
      setV((old) => ({
        ...old,
        js:
          (performance.getEntriesByType("resource") as PerformanceResourceTiming[])
            .filter((r) => {
              try {
                return new URL(r.name).origin === location.origin && r.name.endsWith(".js");
              } catch {
                // Nama resource bisa kosong/bukan URL; lewati alih-alih melempar.
                return false;
              }
            })
            .reduce((sum, r) => sum + r.encodedBodySize, 0) / 1024,
      }));
    js();
    const timer = setTimeout(js, 3000);
    return () => {
      clearTimeout(timer);
      observers.forEach((o) => o.disconnect());
    };
  }, []);
  return v;
}

export function SiteProof() {
  const vitals = useVitals();
  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K";
  const openPalette = () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));
  };

  const rows = [
    {
      label: "Konten utama tampil",
      value: vitals.lcp !== undefined ? `${(vitals.lcp / 1000).toFixed(2)} s` : "tidak diukur browser ini",
    },
    {
      label: "Pergeseran tata letak",
      value: vitals.cls !== undefined ? vitals.cls.toFixed(3) : "tidak diukur browser ini",
    },
    {
      label: "JavaScript terkirim",
      value: vitals.js !== undefined ? `${Math.round(vitals.js)} KB` : "tidak diukur browser ini",
    },
  ];

  return (
    <section id="built" className="section-padding border-t">
      <div className="container-max">
        <div className="mb-12 flex flex-col gap-3">
          <h2 className="h-display text-3xl text-foreground sm:text-4xl">Situs ini juga karya saya</h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Angka di bawah diukur di browsermu saat ini, bukan ditulis tangan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <dl className="flex flex-col border-t lg:col-span-6">
            {rows.map((row) => (
              <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-4 border-b py-5">
                <dt className="text-sm text-muted-foreground">{row.label}</dt>
                <dd className="font-mono text-sm font-semibold tabular-nums text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="flex flex-col border-t lg:col-span-6">
            <li className="border-b">
              <button
                type="button"
                onClick={openPalette}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-foreground transition-colors hover:text-accent-text"
              >
                <span className="flex items-center gap-3">
                  <Search className="size-4 text-muted-foreground" aria-hidden="true" />
                  Tekan {shortcut} untuk mencari apa saja
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </button>
            </li>
            <li className="border-b">
              <button
                type="button"
                onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-medium text-foreground transition-colors hover:text-accent-text"
              >
                <span className="flex items-center gap-3">
                  <SunMoon className="size-4 text-muted-foreground" aria-hidden="true" />
                  Ganti tema dan lihat transisinya
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </button>
            </li>
            <li className="border-b">
              <Link
                to="/cv"
                className="flex w-full items-center justify-between gap-4 py-5 text-sm font-medium text-foreground transition-colors hover:text-accent-text"
              >
                <span className="flex items-center gap-3">
                  <FileText className="size-4 text-muted-foreground" aria-hidden="true" />
                  Buka CV yang siap cetak
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </Link>
            </li>
            <li className="border-b">
              <a
                href="https://github.com/farrelfz/farrelfz.github.io"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between gap-4 py-5 text-sm font-medium text-foreground transition-colors hover:text-accent-text"
              >
                <span className="flex items-center gap-3">
                  <Code2 className="size-4 text-muted-foreground" aria-hidden="true" />
                  Baca kode sumbernya
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
