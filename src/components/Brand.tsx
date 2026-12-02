export function BrandLockup({
  markClass = "size-10",
  textClass = "text-lg",
  hiddenMark = false,
  slot = false,
}: {
  markClass?: string
  textClass?: string
  hiddenMark?: boolean
  slot?: boolean
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        {...(slot ? { "data-brand-slot": "" } : {})}
        src="/logo.svg"
        alt=""
        width={40}
        height={40}
        className={`${markClass} shrink-0 ${hiddenMark ? "opacity-0" : "opacity-100"}`}
      />
      <span className={`wordmark text-paper ${textClass}`}>NEXCODE</span>
    </span>
  )
}
