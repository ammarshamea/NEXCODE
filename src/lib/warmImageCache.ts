import { imageWarmupList } from "../config/images"

export function warmImageCache() {
  if (typeof window === "undefined") return

  const preload = () => {
    for (const src of imageWarmupList) {
      const img = new Image()
      img.decoding = "async"
      img.src = src
    }
  }

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(preload, { timeout: 4000 })
    return
  }

  setTimeout(preload, 1200)
}