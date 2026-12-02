import { LogoMark } from "./LogoMark"

export function BrandLockup({
  markClass = "size-10",
  textClass = "text-lg",
  hiddenMark = false,
  navMark = false,
}: {
  markClass?: string
  textClass?: string
  hiddenMark?: boolean
  navMark?: boolean
  slot?: boolean
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span {...(navMark ? { "data-nav-mark": "" } : {})} className={`inline-flex ${hiddenMark ? "opacity-0" : ""}`}>
        <LogoMark className={markClass} motion={hiddenMark ? "still" : "idle"} />
      </span>
      <span className={`wordmark text-paper ${textClass}`}>NEXCODE</span>
    </span>
  )
}
