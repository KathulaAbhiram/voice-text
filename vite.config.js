import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico"],
      manifest: {
        name: "VoiceText",
        short_name: "VoiceText",
        description: "Voice to Text Converter",
        theme_color: "#2563eb",
        background_color: "#0b1120",
        display: "standalone",
        orientation: "portrait",
        start_url: "/",
        icons: [
          {
            src: "/mic.jpg",
            sizes: "192x192",
            type: "image/jpg"
          },
          {
            src: "/mic_2.jpg",
            sizes: "512x512",
            type: "image/jpg"
          }
        ]
      }
    })
  ]
});