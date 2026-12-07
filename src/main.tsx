import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import { warmImageCache } from "./lib/warmImageCache"
import "./index.css"

warmImageCache()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
