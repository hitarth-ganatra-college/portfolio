import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function normalizeBase(rawBase?: string): string {
  if (!rawBase || rawBase === "/") return "/";
  const withLeading = rawBase.startsWith("/") ? rawBase : `/${rawBase}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

/**
 * Generates dist/404.html so direct refreshes on sub-routes (e.g. /repo/projects)
 * redirect cleanly back to index.html on GitHub Pages without losing route or query params.
 */
function ghPagesSpaFallback(base: string): Plugin {
  const pathSegmentsToKeep = base.split("/").filter(Boolean).length;

  return {
    name: "gh-pages-spa-fallback",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      if (!fs.existsSync(distDir)) return;

      const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting…</title>
    <script>
      (function () {
        var pathSegmentsToKeep = ${pathSegmentsToKeep};
        var l = window.location;
        l.replace(
          l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
          l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
          l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
          (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
          l.hash
        );
      })();
    </script>
  </head>
  <body></body>
</html>
`;
      fs.writeFileSync(path.join(distDir, "404.html"), html, "utf-8");
    },
  };
}

const resolvedBase = normalizeBase(process.env.VITE_BASE_PATH);

export default defineConfig({
  base: resolvedBase,
  plugins: [react(), tailwindcss(), ghPagesSpaFallback(resolvedBase)],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ["three"],
          motion: ["framer-motion"],
          router: ["react-router-dom"],
        },
      },
    },
  },
});
