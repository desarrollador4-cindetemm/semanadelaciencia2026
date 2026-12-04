import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    // Ruta base donde se publica la app (ej. "/semana2026/"). Se define en .env con BASE_PATH.
    base: env.BASE_PATH || "/",
  };
});
