import { site } from "../config/site"
import { images } from "../config/images"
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
  const name = <span className={`wordmark text-paper ${textClass}`}>{site.name}</span>

  if (navMark) {
    return (
      <span className="inline-flex items-center gap-2 sm:gap-2.5">
        <span {...{ "data-nav-mark": "" }} className={`inline-flex shrink-0 ${hiddenMark ? "opacity-0" : ""}`}>
          <LogoMark className={markClass} motion={hiddenMark ? "still" : "idle"} />
        </span>
        {name}
        <span className="inline-flex shrink-0">
          <img src={images.navLogo} alt="" className="h-7 w-auto object-contain sm:h-8" decoding="async" />
        </span>
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`inline-flex ${hiddenMark ? "opacity-0" : ""}`}>
        <LogoMark className={markClass} motion={hiddenMark ? "still" : "idle"} />
      </span>
      {name}
    </span>
  )
}