import { defineConfig } from "vite";

// base: "./" pitää polut suhteellisina, jotta dist-kansion voi esikatsella mistä tahansa kansiosta.
export default defineConfig({
  base: "./",
  server: { port: 5173, host: "127.0.0.1" },
  preview: { port: 4173, host: "127.0.0.1" },
});
