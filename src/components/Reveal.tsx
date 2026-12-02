import type { ReactNode } from "react"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(() => {
    if (reduced || !ref.current) return
    gsap.from(ref.current, {
      y: 28,
      opacity: 0,
      duration: 0.75,
      delay,
      ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
    })
  }, { dependencies: [reduced, delay] })

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
