import { useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import { Reveal } from "./Reveal"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

const regionScale = ["text-2xl sm:text-3xl", "text-lg sm:text-xl", "text-xl sm:text-2xl", "text-lg sm:text-xl"]

export function Achievements() {
  const { dict } = useLocale()

  return (
    <section className="scroll-mt-24 px-5 py-12 sm:px-8 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <h2 className="section-title text-paper">{dict.achievements.title}</h2>
          <p className="mt-4 max-w-2xl leading-8 text-muted">{dict.achievements.lead}</p>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {dict.achievements.stats.map((stat) => (
            <div key={stat.label}>
              <p className="wordmark text-4xl text-paper sm:text-5xl">
                <CountUp value={stat.value} />
                <span className="text-amber">+</span>
              </p>
              <p className="mt-3 max-w-xs text-base leading-7 text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <ul className="mt-16 flex flex-wrap items-end gap-x-10 gap-y-6">
          {dict.achievements.regions.map((region, index) => (
            <li key={region} className={`${regionScale[index] ?? "text-2xl"} font-semibold text-paper`}>
              {region}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  const [text, setText] = useState(reduced ? String(value) : "0")

  useGSAP(() => {
    if (reduced) {
      setText(String(value))
      return
    }
    const counter = { n: 0 }
    gsap.to(counter, {
      n: value,
      duration: 1.3,
      ease: "power2.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      onUpdate: () => setText(String(Math.round(counter.n))),
    })
  }, { dependencies: [reduced, value] })

  return <span ref={ref}>{text}</span>
}
