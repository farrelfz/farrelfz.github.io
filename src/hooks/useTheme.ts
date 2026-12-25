import { useSyncExternalStore } from "react";

const KEY = "farrel_theme";
const root = document.documentElement;
const listeners = new Set<() => void>();

/** Kelas `.dark` di <html> adalah satu-satunya sumber; dipasang awal oleh skrip di index.html. */
const isDarkNow = () => root.classList.contains("dark");
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

function apply(dark: boolean) {
  root.classList.toggle("dark", dark);
  try {
    localStorage.setItem(KEY, dark ? "dark" : "light");
  } catch {
    // Penyimpanan diblokir: tema tetap berlaku untuk kunjungan ini.
  }
  listeners.forEach((fn) => fn());
}

/** Tema baru menyebar melingkar dari titik `origin` bila browser mendukung View Transitions. */
export function toggleTheme(origin?: { x: number; y: number }) {
  const next = !isDarkNow();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) return apply(next);
  root.style.setProperty("--reveal-x", `${origin?.x || innerWidth / 2}px`);
  root.style.setProperty("--reveal-y", `${origin?.y || 0}px`);
  document.startViewTransition(() => apply(next));
}

export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, isDarkNow);
  // `theme` tetap diekspor untuk Toaster sonner (dipakai di luar daftar berkas ubahan).
  return { theme: isDark ? ("dark" as const) : ("light" as const), isDark, toggleTheme };
}
