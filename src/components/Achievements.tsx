import { useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import { FootprintMap } from "./FootprintMap"
import { OutlineDigits } from "./OutlineDigits"
import { Reveal } from "./Reveal"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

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
              <OutlineStat value={stat.value} />
              <p className="mt-4 max-w-xs text-base leading-7 text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <FootprintMap labels={dict.achievements.regions} />
      </div>
    </section>
  )
}

function OutlineStat({ value }: { value: number }) {
  const ref = useRef<SVGSVGElement>(null)
  const reduced = usePrefersReducedMotion()
  const [shown, setShown] = useState(reduced ? String(value) : "0")
  const text = `${shown}+`

  useGSAP(() => {
    if (reduced) {
      setShown(String(value))
      return
    }
    const counter = { n: 0 }
    gsap.to(counter, {
      n: value,
      duration: 1.3,
      ease: "power2.out",
      scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      onUpdate: () => setShown(String(Math.round(counter.n))),
    })
  }, { dependencies: [reduced, value] })

  return <OutlineDigits ref={ref} text={text} label={`${value}+`} className="stat-outline" />
}
