import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({ autoCodeSplitting: true, target: "react" }),
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      "@client": path.resolve(__dirname, "./src"),
      "@server": path.resolve(__dirname, "../server/src"),
      "@schemas": path.resolve(__dirname, "../schemas/src"),
      "@utils": path.resolve(__dirname, "../utils/src"),
    },
  },

  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3000",
        changeOrigin: true,
        secure: false,
      },
      "/assets": {
        target: "http://127.0.0.1:3000",
        changeOrigin: true,
        secure: false,
      },
      "/api/ws": {
        target: "ws://127.0.0.1:3000",
        changeOrigin: true,
        ws: true,
        secure: false,
      },
    },
    allowedHosts: ["minicurso.cardtunic.cc"],
  },

  build: {
    outDir: "../server/public/client",
    emptyOutDir: true,
  },
});
