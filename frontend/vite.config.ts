import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// @ts-ignore
const srcPath = new URL('./src', import.meta.url).pathname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": srcPath,
    },
  },
});
