import { Suspense, useEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { m } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingSocials } from "@/components/layout/FloatingSocials";
import { canonical, metaFor } from "@/data/seo";

function usePageMeta(pathname: string) {
  useEffect(() => {
    const meta = metaFor(pathname);
    const known = meta.path !== "/404";
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);

    const head = document.head;
    const link = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const robots = head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (known) {
      if (link) link.href = canonical(meta.path);
      else {
        const created = document.createElement("link");
        created.rel = "canonical";
        created.href = canonical(meta.path);
        head.appendChild(created);
      }
      robots?.remove();
    } else {
      link?.remove();
      if (robots) robots.content = "noindex";
      else {
        const created = document.createElement("meta");
        created.name = "robots";
        created.content = "noindex";
        head.appendChild(created);
      }
    }
  }, [pathname]);
}

/** Halaman baru mulai dari atas; tautan #hash menunggu sampai seksi tujuan selesai dimuat. */
function useScrollOnNavigate(pathname: string, hash: string, key: string) {
  const type = useNavigationType();
  useEffect(() => {
    if (!hash) {
      if (type !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      // Hash tidak valid (mis. `#%`): tidak ada seksi yang bisa dituju.
      return;
    }
    let tries = 0;
    let timer = 0;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "instant" });
      else if (tries++ < 40) timer = window.setTimeout(seek, 50);
    };
    seek();
    return () => clearTimeout(timer);
  }, [pathname, hash, key, type]);
}

export function Layout() {
  const { pathname, hash, key } = useLocation();
  usePageMeta(pathname);
  useScrollOnNavigate(pathname, hash, key);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Langsung ke isi
      </a>
      <Navbar />
      <FloatingSocials />
      <main id="main" tabIndex={-1} className="flex-1 overflow-x-clip outline-none">
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <m.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </m.div>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
