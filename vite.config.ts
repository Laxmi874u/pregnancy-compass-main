import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

import path from "path"; // ✅ important

export default defineConfig({
  plugins: [
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // allows @/components/... imports
    },
  },
  server: {
    port: 8080,
    hmr: { overlay: false }, // optional
  },
});
