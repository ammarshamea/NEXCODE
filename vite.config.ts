import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const imageCacheControl = "public, max-age=31536000, immutable"

function imageCacheHeaders(): Plugin {
  const attach = (server: { middlewares: { use: (fn: (req: any, res: any, next: () => void) => void) => void } }) => {
    server.middlewares.use((req, res, next) => {
      if (req.url?.startsWith("/images/")) {
        res.setHeader("Cache-Control", imageCacheControl)
      }
      next()
    })
  }

  return {
    name: "image-cache-headers",
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), imageCacheHeaders()],
})