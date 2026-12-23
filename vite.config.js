import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { PAGE_META } from "./src/pageMeta.js";

// Writes sitemap.xml and robots.txt into dist/ at build time, from the page list in
// src/pageMeta.js and the site address in .env (VITE_SITE_URL).
function seoFiles(siteUrl) {
  const base = siteUrl.replace(/\/$/, "");
  return {
    name: "earnability-seo-files",
    apply: "build",
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const urls = Object.entries(PAGE_META).map(([path, m]) =>
        `  <url>\n    <loc>${base}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${m.priority || "0.5"}</priority>\n  </url>`
      );
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  // Without a .env file, fall back to the placeholder address so the build still works.
  // index.html reads VITE_SITE_URL too, so set it on process.env as well.
  if (!env.VITE_SITE_URL) env.VITE_SITE_URL = process.env.VITE_SITE_URL = "https://www.earnabilityfund.org";
  return {
    plugins: [react(), seoFiles(env.VITE_SITE_URL || "")],
    // Fixed ports so this project doesn't clash with other apps on 5173.
    // strictPort: fail with a clear error instead of silently picking another port.
    // host 127.0.0.1: listen on IPv4 localhost, which every browser can reach
    // (by default Vite may listen only on IPv6 ::1 on Windows).
    server: { host: "127.0.0.1", port: 5300, strictPort: true },
    preview: { host: "127.0.0.1", port: 5301, strictPort: true },
  };
});
