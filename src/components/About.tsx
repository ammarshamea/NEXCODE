import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { Reveal } from "./Reveal"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

export function About() {
  const { dict } = useLocale()
  const about = dict.about
  const section = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(() => {
    if (reduced) return
    gsap.to(".about-index", {
      y: -70,
      ease: "none",
      scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true },
    })
  }, { scope: section, dependencies: [reduced] })

  return (
    <section id="about" ref={section} className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8 md:py-32 lg:px-12">
      <p className="about-index wordmark pointer-events-none absolute -top-16 start-[-6vw] text-[28vw] leading-none text-paper/[0.06]" aria-hidden="true">
        01
      </p>
      <div className="relative mx-auto max-w-[1280px]">
        <Reveal>
          <h2 className="max-w-[16ch] text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1.05] text-paper">{about.title}</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="text-xl leading-9 text-paper sm:text-2xl">{about.lead}</p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:pt-4">
            <p className="text-base leading-8 text-muted">{about.body}</p>
          </Reveal>
        </div>
        <div className="engine-line is-live mt-12" aria-hidden="true" />
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <Reveal>
            <p className="wordmark text-sm text-amber">01</p>
            <h3 className="mt-3 text-3xl text-paper sm:text-4xl">{about.visionTitle}</h3>
            <p className="mt-4 max-w-md text-base leading-8 text-muted">{about.vision}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="wordmark text-sm text-amber">02</p>
            <h3 className="mt-3 text-3xl text-paper sm:text-4xl">{about.missionTitle}</h3>
            <p className="mt-4 max-w-md text-base leading-8 text-muted">{about.mission}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
