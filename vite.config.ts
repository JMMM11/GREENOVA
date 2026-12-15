import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.BASE_PATH ?? "/",
  envPrefix: ["VITE_", "SITE_"],
  build: { target: "es2022", chunkSizeWarningLimit: 900 },
});
