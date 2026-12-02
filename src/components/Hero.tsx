import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { Button } from "./Button"
import { HeroArchitecture } from "./HeroArchitecture"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

export function Hero({ live }: { live: boolean }) {
  const { dict } = useLocale()
  const copy = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(() => {
    if (!live || reduced || !copy.current) return
    gsap.from(copy.current, { y: 42, opacity: 0, duration: 0.95, ease: "power3.out" })
  }, { dependencies: [live, reduced] })

  return (
    <section id="top" className="relative overflow-hidden px-5 pb-14 pt-24 sm:px-8 lg:flex lg:min-h-[100svh] lg:flex-col lg:px-10 lg:pb-10 lg:pt-24">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 start-0 w-px bg-gradient-to-b from-red via-orange to-amber opacity-80" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-[1200px] flex-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div ref={copy} className="relative z-10 min-w-0 max-w-xl">
          <p className="wordmark text-sm text-amber" lang="en" dir="ltr">
            {dict.hero.support}
          </p>
          <h1 className="mt-3 text-balance text-[clamp(1.7rem,2.5vw,2.85rem)] font-semibold leading-[1.28] text-paper">
            {dict.hero.title}
          </h1>
          <p className="mt-5 max-w-[46ch] text-base leading-7 text-muted">{dict.hero.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="#contact">{dict.ctaStart}</Button>
            <Button href="#services" variant="ghost">
              {dict.ctaExplore}
            </Button>
          </div>
        </div>
        <div className={`relative z-0 min-w-0 ${live ? "is-live" : ""}`}>
          <HeroArchitecture play={live} />
        </div>
      </div>
    </section>
  )
}
