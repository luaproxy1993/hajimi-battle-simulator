import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "grok/canvas": fileURLToPath(new URL("./src/grok-canvas-shim.tsx", import.meta.url)),
    },
  },
  build: { outDir: "docs", emptyOutDir: true },
});
