import { defineConfig } from "vite";

// Paikallisesti base "./" pitää polut suhteellisina. GitHub Pages -buildissa (workflow asettaa
// BASE_PATH=/kaijasivusto/) polut kirjoitetaan repon alipolun mukaan.
export default defineConfig({
  base: process.env.BASE_PATH ?? "./",
  server: { port: 5173, host: "127.0.0.1" },
  preview: { port: 4173, host: "127.0.0.1" },
});
