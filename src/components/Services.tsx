import { useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

const chipTone = [
  "bg-surface/90 ring-paper/12",
  "bg-amber/[0.12] ring-amber/25",
  "bg-orange/[0.1] ring-orange/22",
  "bg-red/[0.08] ring-red/20",
] as const

export function Services() {
  const { dict } = useLocale()
  const section = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const items = dict.services.items
  const [pinned, setPinned] = useState<string | null>(null)

  useGSAP(() => {
    if (reduced || !section.current) return
    gsap.from(".svc-chip", {
      y: 14,
      opacity: 0,
      scale: 0.94,
      duration: 0.45,
      stagger: 0.045,
      ease: "back.out(1.35)",
      scrollTrigger: { trigger: section.current, start: "top 78%", once: true },
    })
  }, { scope: section, dependencies: [reduced] })

  return (
    <section id="services" ref={section} className="scroll-mt-24 px-5 py-12 sm:px-8 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1180px]">
        <h2 className="section-title text-paper">{dict.services.title}</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{dict.services.lead}</p>

        <ul className="svc-cloud mt-10 flex flex-wrap justify-center gap-2 sm:gap-2.5 md:mt-12 md:gap-3">
          {items.map((item, index) => {
            const open = pinned === item.id
            const tilt = index % 2 === 0 ? "-rotate-1" : "rotate-1"
            return (
              <li key={item.id} className={`svc-chip ${reduced ? "" : tilt}`}>
                <button
                  type="button"
                  className={`inline-flex max-w-[18rem] items-center justify-center rounded-full px-3.5 py-2 text-center text-sm leading-snug ring-1 transition-[transform,colors,box-shadow] duration-300 motion-safe:hover:z-10 motion-safe:hover:scale-[1.03] motion-safe:hover:rotate-0 sm:px-4 sm:py-2.5 sm:text-[0.9rem] ${
                    open
                      ? "bg-gradient-to-l from-red via-orange to-amber text-ink shadow-[0_12px_40px_rgba(242,110,43,0.28)] ring-transparent"
                      : `text-paper ${chipTone[index % chipTone.length]}`
                  }`}
                  aria-pressed={open}
                  onClick={() => setPinned((prev) => (prev === item.id ? null : item.id))}
                >
                  {item.title}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}