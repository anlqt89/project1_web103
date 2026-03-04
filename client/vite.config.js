import { defineConfig } from "vite";

export default defineConfig({
  appType: "spa",
  build: {
    outDir: "../server/public",
    emptyOutDir: true,
  },
  server: {
    proxy: {
      "/gifts": {
        target: "http://localhost:3001",
      },
    },
  },
});
