import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The desktop app (Tauri) loads this same build. Tauri expects a fixed dev port.
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: { port: 1420, strictPort: true },
  envPrefix: ["VITE_", "TAURI_ENV_"],
  build: { target: "es2022", sourcemap: true },
});
