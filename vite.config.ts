import { mkdirSync, writeFileSync } from "node:fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

import {
  SITE_URL,
  absoluteUrl,
  homeMeta,
  indexablePages,
  type PageMeta,
} from "./src/seo";

const escapeAttribute = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const fillPage = (html: string, page: PageMeta) =>
  html
    .replaceAll("__PAGE_TITLE__", escapeAttribute(page.title))
    .replaceAll("__PAGE_DESCRIPTION__", escapeAttribute(page.description))
    .replaceAll("__PAGE_URL__", absoluteUrl(page.path))
    .replaceAll("__PAGE_IMAGE__", `${SITE_URL}${page.image}`)
    .replaceAll("__PAGE_IMAGE_ALT__", escapeAttribute(page.imageAlt))
    .replaceAll(
      "__PAGE_ROBOTS__",
      page.noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large",
    );

// Gives every page its own title, description, canonical URL and preview
// image in the HTML itself, so search engines and link previews (which
// often don't run JavaScript) see the right ones. Also writes the sitemap
// and robots.txt.
const seoPages = (): Plugin => {
  let template = "";
  let outDir = "dist";

  return {
    name: "seo-pages",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml: {
      order: "post",
      handler(html) {
        template = html.replaceAll("__SITE_URL__", SITE_URL);
        return fillPage(template, homeMeta);
      },
    },
    closeBundle() {
      if (!template) return;

      // With cleanUrls on Vercel, /projects/foo is served from
      // projects/foo.html; anything else falls back to index.html.
      for (const page of indexablePages) {
        if (page.path === "/") continue;
        const file = path.join(outDir, `${page.path.slice(1)}.html`);
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, fillPage(template, page));
      }

      const today = new Date().toISOString().slice(0, 10);
      const urls = indexablePages
        .map(
          (page) =>
            `  <url>\n    <loc>${absoluteUrl(page.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
        )
        .join("\n");
      writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      writeFileSync(
        path.join(outDir, "robots.txt"),
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      );
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoPages()],
  server: {
    allowedHosts: ["disloyal-baroness.outray.app"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
