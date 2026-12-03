import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
// Relative base './' so the same build works at domain root and under /adlai-web-app/ on GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: "./",
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: { chunkSizeWarningLimit: 1200 }
});
