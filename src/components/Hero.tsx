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
    <section id="top" className="relative overflow-hidden px-5 pb-10 pt-24 sm:px-8 lg:min-h-[100svh] lg:px-12 lg:pb-16 lg:pt-28">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 start-0 w-px bg-gradient-to-b from-red via-orange to-amber opacity-80" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1440px] items-end gap-6 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-0">
        <div ref={copy} className="relative z-10 max-w-xl pb-2 lg:pb-10">
          <p className="wordmark text-sm text-amber sm:text-base" lang="en" dir="ltr">
            {dict.hero.support}
          </p>
          <h1 className="mt-4 max-w-[12ch] text-[clamp(2.7rem,6.4vw,6.5rem)] font-semibold leading-[0.98] text-paper sm:max-w-[14ch]">
            {dict.hero.title}
          </h1>
          <p className="mt-6 max-w-md text-base leading-8 text-muted sm:text-lg">{dict.hero.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#contact">{dict.ctaStart}</Button>
            <Button href="#services" variant="ghost">
              {dict.ctaExplore}
            </Button>
          </div>
        </div>
        <div className={`relative z-0 lg:-mb-6 lg:translate-y-8 ${live ? "is-live" : ""}`}>
          <HeroArchitecture play={live} />
        </div>
      </div>
    </section>
  )
}
