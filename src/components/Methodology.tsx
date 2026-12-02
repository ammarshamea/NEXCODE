import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

export function Methodology() {
  const { dict, dir } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const lineY = useRef<HTMLDivElement>(null)
  const lineX = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const origin = dir === "rtl" ? "right center" : "left center"

  useGSAP(() => {
    const trigger = ref.current
    if (!trigger) return
    if (reduced) {
      gsap.set([lineY.current, lineX.current], { scaleY: 1, scaleX: 1 })
      return
    }
    gsap.fromTo(lineY.current, { scaleY: 0 }, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger, start: "top 75%", end: "bottom 55%", scrub: 0.6 },
    })
    gsap.fromTo(lineX.current, { scaleX: 0 }, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger, start: "top 75%", end: "bottom 55%", scrub: 0.6 },
    })
  }, { dependencies: [reduced, dir] })

  return (
    <section id="method" ref={ref} className="scroll-mt-24 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <h2 className="text-3xl font-semibold text-paper sm:text-5xl">{dict.method.title}</h2>
        <p className="mt-4 max-w-2xl leading-8 text-muted">{dict.method.lead}</p>
        <div className="relative mt-14">
          <div className="absolute start-[7px] top-1 hidden h-[calc(100%-1rem)] w-px bg-paper/15 max-lg:block" aria-hidden="true" />
          <div
            ref={lineY}
            className="absolute start-[7px] top-1 hidden h-[calc(100%-1rem)] w-px origin-top max-lg:block"
            style={{ background: "linear-gradient(#E14329, #F26E2B, #F9A226)" }}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 top-1 hidden h-px bg-paper/15 lg:block" aria-hidden="true" />
          <div
            ref={lineX}
            className="absolute inset-x-0 top-1 hidden h-px lg:block"
            style={{
              transformOrigin: origin,
              background:
                dir === "rtl"
                  ? "linear-gradient(270deg,#E14329,#F26E2B,#F9A226)"
                  : "linear-gradient(90deg,#E14329,#F26E2B,#F9A226)",
            }}
            aria-hidden="true"
          />
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-5">
            {dict.method.steps.map((step, index) => (
              <li key={step.title} className="relative ps-8 lg:ps-0">
                <span className="absolute start-0 top-1 size-4 rounded-full bg-canvas ring-2 ring-amber lg:static lg:mb-6 lg:block" />
                <p className="wordmark text-sm text-amber">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl text-paper">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
