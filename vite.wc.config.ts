import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Build do Web Component `<genova-sundayschool-app>` (ESM auto-contido).
 * Saída: dist/genova-sundayschool-app.js (CSS Tailwind embutido via `?inline`).
 * O build do Next.js (`next build`) não é afetado.
 */
export default defineConfig({
  root: __dirname,
  publicDir: false, // public/ é do Next.js; não entra no bundle
  plugins: [tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, ".") },
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      // "use client" é diretiva do Next.js; sem efeito (e ruído) no bundle do Web Component.
      onwarn(warning, defaultHandler) {
        if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
        defaultHandler(warning);
      },
    },
    lib: {
      entry: path.resolve(__dirname, "src/wc/index.tsx"),
      formats: ["es"],
      fileName: () => "genova-sundayschool-app.js",
    },
  },
});
