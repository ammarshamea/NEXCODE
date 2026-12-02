import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import type { ProjectItem } from "../content/types"

export function ProjectMock({ id }: { id: ProjectItem["id"] }) {
  return (
    <div dir="ltr" aria-hidden="true">
      {id === "pos" && <PosMock />}
      {id === "menu" && <MenuMock />}
      {id === "shop" && <ShopMock />}
      {id === "delivery" && <DeliveryMock />}
    </div>
  )
}

function PosMock() {
  return (
    <div className="grid gap-3 rounded-[1.6rem] bg-surface p-4 ring-1 ring-paper/10 sm:grid-cols-[1.25fr_0.75fr]">
      <div className="grid grid-cols-2 gap-2">
        {["A", "B", "C", "D"].map((item) => (
          <div key={item} className="rounded-2xl bg-canvas p-3">
            <div className="mb-8 h-1.5 w-12 rounded-full" style={{ background: "linear-gradient(120deg,#E14329,#F9A226)" }} />
            <div className="h-2 w-16 rounded-full bg-paper/20" />
            <div className="mt-2 h-2 w-8 rounded-full bg-paper/10" />
          </div>
        ))}
      </div>
      <div className="flex flex-col rounded-2xl bg-canvas p-3">
        <div className="space-y-3">
          <div className="h-2 rounded-full bg-paper/20" />
          <div className="h-2 w-4/5 rounded-full bg-paper/10" />
          <div className="h-2 w-2/3 rounded-full bg-paper/10" />
          <div className="h-2 w-3/4 rounded-full bg-paper/10" />
        </div>
        <div className="my-4 border-t border-dashed border-paper/20" />
        <div className="mt-auto h-9 rounded-full" style={{ background: "linear-gradient(120deg,#E14329,#F26E2B 55%,#F9A226)" }} />
      </div>
    </div>
  )
}

function MenuMock() {
  const cells = [
    1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1,
  ]
  return (
    <div className="mx-auto w-[15rem] rounded-[2rem] bg-surface p-3 ring-1 ring-paper/15">
      <div className="rounded-[1.5rem] bg-canvas px-4 py-5">
        <div className="mx-auto grid w-24 grid-cols-5 gap-1">
          {cells.map((cell, index) => (
            <span key={index} className={`aspect-square ${cell ? "bg-paper" : "bg-transparent"}`} />
          ))}
        </div>
        <div className="mt-5 space-y-3">
          {[0, 1, 2].map((row) => (
            <div key={row} className="flex items-center gap-3">
              <span className="size-2 rounded-full bg-orange" />
              <span className="h-2 flex-1 rounded-full bg-paper/15" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ShopMock() {
  return (
    <div className="overflow-hidden rounded-[1.6rem] bg-surface ring-1 ring-paper/10">
      <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3">
        <span className="size-2 rounded-full bg-red" />
        <span className="size-2 rounded-full bg-amber" />
        <span className="size-2 rounded-full bg-orange" />
      </div>
      <div className="grid grid-cols-3 gap-3 p-4">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-2xl bg-canvas p-3">
            <div className="mb-6 aspect-square rounded-xl" style={{ background: "linear-gradient(160deg,#E14329,#F9A226)" }} />
            <div className="h-2 w-full rounded-full bg-paper/15" />
          </div>
        ))}
      </div>
      <div className="mx-4 mb-4 h-9 rounded-full bg-canvas ring-1 ring-amber/50" />
    </div>
  )
}

function DeliveryMock() {
  const reduced = usePrefersReducedMotion()
  return (
    <div className={`rounded-[1.6rem] bg-surface p-5 ring-1 ring-paper/10 ${reduced ? "" : "is-live"}`}>
      <svg viewBox="0 0 360 150" className="h-auto w-full">
        <path d="M40 78 H320" fill="none" stroke="#F26E2B" strokeWidth="1.4" className="flow" />
        {!reduced && (
          <circle r="4" fill="#F9A226">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M40 78 H320" />
          </circle>
        )}
        <rect x="16" y="48" width="48" height="48" rx="8" fill="#211B2A" stroke="#F9A226" />
        <circle cx="180" cy="72" r="22" fill="#211B2A" stroke="#F26E2B" />
        <rect x="292" y="52" width="48" height="48" rx="24" fill="#211B2A" stroke="#E14329" />
      </svg>
    </div>
  )
}
