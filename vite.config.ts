import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("framer-motion")) {
            return "framer-motion";
          }
          if (id.includes("@radix-ui")) {
            return "radix-ui";
          }
        },
      },
    },
    assetsInlineLimit: 4096,
  },
  server: {
    port: 8080,
    host: true,
    strictPort: true,
  },
});
