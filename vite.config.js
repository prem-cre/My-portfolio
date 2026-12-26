import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite"
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves from /My-portfolio/, Vercel from the domain root
  base: process.env.VERCEL ? '/' : '/My-portfolio/',
  plugins: [react(),tailwindcss()],
  resolve:{
    alias:{
      "@":path.resolve(__dirname,"./src"),
    },
  },
});


