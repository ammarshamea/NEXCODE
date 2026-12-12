import { createHash } from "node:crypto"
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { join, relative, sep } from "node:path"
import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const imageCacheControl = "public, max-age=31536000, immutable"

function imageCacheHeaders(): Plugin {
  const attach = (server: { middlewares: { use: (fn: (req: any, res: any, next: () => void) => void) => void } }) => {
    server.middlewares.use((req, res, next) => {
      const path = req.url?.split("?")[0] ?? ""
      if (path.startsWith("/images/") || path === "/logo.svg") {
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

function fingerprintPublicImages(): Plugin {
  return {
    name: "fingerprint-public-images",
    apply: "build",
    closeBundle() {
      const dist = join(process.cwd(), "dist")
      const imagesDir = join(dist, "images")
      if (!statSync(imagesDir, { throwIfNoEntry: false })?.isDirectory()) return

      const replacements = new Map<string, string>()
      const walkImages = (dir: string) => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const full = join(dir, entry.name)
          if (entry.isDirectory()) {
            walkImages(full)
            continue
          }
          const urlPath = `/${relative(dist, full).split(sep).join("/")}`
          const hash = createHash("sha256").update(readFileSync(full)).digest("hex").slice(0, 10)
          replacements.set(urlPath, `${urlPath}?v=${hash}`)
        }
      }
      walkImages(imagesDir)

      const ordered = [...replacements.entries()].sort((a, b) => b[0].length - a[0].length)
      const rewrite = (file: string) => {
        const text = readFileSync(file, "utf8")
        let next = text
        for (const [from, to] of ordered) next = next.split(from).join(to)
        if (next !== text) writeFileSync(file, next)
      }

      const walkOutput = (dir: string) => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const full = join(dir, entry.name)
          if (entry.isDirectory()) {
            if (full !== imagesDir) walkOutput(full)
            continue
          }
          if (/\.(?:js|html|css)$/.test(entry.name)) rewrite(full)
        }
      }
      walkOutput(dist)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), imageCacheHeaders(), fingerprintPublicImages()],
})