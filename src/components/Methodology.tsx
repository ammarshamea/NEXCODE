import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { OutlineDigits } from "./OutlineDigits"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

export function Methodology() {
  const { dict, dir } = useLocale()
  const ref = useRef<HTMLElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(() => {
    const trigger = ref.current
    if (!trigger) return
    if (reduced) {
      gsap.set(line.current, { scaleX: 1 })
      return
    }
    gsap.from(".method-step", {
      y: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger, start: "top 78%", once: true },
    })
    gsap.fromTo(line.current, { scaleX: 0 }, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger, start: "top 70%", end: "center 55%", scrub: 0.4 },
    })
  }, { scope: ref, dependencies: [reduced, dir] })

  return (
    <section id="method" ref={ref} className="scroll-mt-24 overflow-hidden px-5 py-12 sm:px-8 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1180px]">
        <h2 className="section-title text-paper">{dict.method.title}</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{dict.method.lead}</p>

        <ol className="mt-12 flex flex-col gap-10 lg:hidden">
          {dict.method.steps.map((step, index) => (
            <li key={step.title} className="method-step relative ps-10">
              {index < dict.method.steps.length - 1 && (
                <span className="absolute start-[7px] top-6 h-[calc(100%+2.5rem)] w-px bg-paper/15" aria-hidden="true" />
              )}
              <span className="absolute start-0 top-1 size-4 rounded-full bg-canvas ring-2 ring-amber" aria-hidden="true" />
              <StepCopy index={index} title={step.title} summary={step.summary} />
            </li>
          ))}
        </ol>

        <div className="relative mt-12 hidden lg:grid lg:grid-cols-5">
          <div
            ref={line}
            className="z-0 col-span-5 row-start-2 mx-[8%] h-px self-center"
            style={{
              background: dir === "rtl"
                ? "linear-gradient(270deg,#E14329,#F26E2B,#F9A226)"
                : "linear-gradient(90deg,#E14329,#F26E2B,#F9A226)",
            }}
            aria-hidden="true"
          />
          <ol className="contents">
            {dict.method.steps.map((step, index) => {
              const above = index % 2 === 0
              return (
                <li key={step.title} className="contents">
                  <div className="method-step flex items-end px-3 pb-8" style={{ gridColumn: index + 1, gridRow: 1 }}>
                    {above && <StepCopy index={index} title={step.title} summary={step.summary} />}
                  </div>
                  <div className="relative z-10 flex justify-center" style={{ gridColumn: index + 1, gridRow: 2 }} aria-hidden="true">
                    <span className="size-4 rounded-full bg-canvas ring-[3px] ring-amber" />
                  </div>
                  <div className="flex items-start px-3 pt-8" style={{ gridColumn: index + 1, gridRow: 3 }}>
                    {!above && <StepCopy index={index} title={step.title} summary={step.summary} />}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

function StepCopy({ index, title, summary }: { index: number; title: string; summary: string }) {
  return (
    <div className="min-w-0">
      <OutlineDigits text={String(index + 1).padStart(2, "0")} />
      <h3 className="mt-2 text-lg font-semibold leading-snug text-paper">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-muted">{summary}</p>
    </div>
  )
}
