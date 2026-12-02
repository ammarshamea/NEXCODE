import type { PointerEvent, ReactNode } from "react"
import { useRef } from "react"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse" || !ref.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    gsap.to(ref.current, {
      x: Math.max(-8, Math.min(8, dx * 0.22)),
      y: Math.max(-6, Math.min(6, dy * 0.22)),
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    })
  }

  return (
    <div
      ref={ref}
      className={`inline-flex ${className}`}
      onPointerMove={onMove}
      onPointerLeave={() => {
        if (!ref.current) return
        gsap.to(ref.current, { x: 0, y: 0, duration: 0.55, ease: "power3.out", overwrite: "auto" })
      }}
    >
      {children}
    </div>
  )
}
