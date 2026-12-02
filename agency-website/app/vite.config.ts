import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  build: {
    // Built into the Worker's asset directory. worker.js, functions/ and
    // _headers stay where they are and keep serving /api/* unchanged.
    outDir: path.resolve(__dirname, "../dist"),
    emptyOutDir: true,
    assetsInlineLimit: 0,
  },
})
