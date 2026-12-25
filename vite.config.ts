import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { headTags, metaFor, routes, sitemap } from "./src/data/seo.ts";

// The canonical URL is the GitHub Pages root (farrelfz.github.io). For a
// subpath build (e.g. local parity testing), override with BASE_URL env var.
const BASE = process.env.BASE_URL ?? "/";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: BASE,
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    {
      name: "static-routes",
      enforce: "post",
      // Dev: isi meta sesuai rute yang diminta.
      transformIndexHtml(html, ctx) {
        return ctx.server
          ? html.replace("<!--seo-->", () => headTags(metaFor(ctx.originalUrl?.split("?")[0] ?? "/")))
          : html;
      },
      // Build: GitHub Pages tidak punya rewrite, jadi tiap rute mendapat index.html
      // sendiri (HTTP 200 + meta sendiri). Rute tak dikenal jatuh ke 404.html.
      generateBundle(_options, bundle) {
        const html = bundle["index.html"];
        if (html?.type !== "asset") return this.error("index.html tidak ada di bundle");
        const motion = Object.values(bundle).find(
          (c) => c.type === "chunk" && (c.facadeModuleId?.endsWith("motion-features.ts") || c.name === "motion-features"),
        );
        const preload = motion ? `<link rel="modulepreload" href="${BASE}${motion.fileName}">` : "";
        const shell = String(html.source).replace("<head>", `<head>\n    ${preload}`);
        if (!shell.includes("<!--seo-->")) return this.error("Penanda <!--seo--> hilang dari index.html");
        const render = (path: string) => shell.replace("<!--seo-->", () => headTags(metaFor(path)));
        html.source = render("/");
        for (const { path } of routes) {
          if (path !== "/") this.emitFile({ type: "asset", fileName: `${path.slice(1)}/index.html`, source: render(path) });
        }
        this.emitFile({ type: "asset", fileName: "404.html", source: render("/404") });
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap() });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
