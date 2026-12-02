import { useRef, useState, type KeyboardEvent } from "react"
import { useGSAP } from "@gsap/react"
import { ServiceDiagram } from "./ServiceDiagram"
import { Reveal } from "./Reveal"
import { gsap } from "../lib/gsap"
import { useMinWidth } from "../hooks/useMinWidth"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

export function Services() {
  const { dict } = useLocale()
  const wide = useMinWidth(1024)
  const [active, setActive] = useState(0)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const listRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(() => {
    const button = tabs.current[active]
    const bar = barRef.current
    if (!wide || !button || !bar || reduced) return
    gsap.to(bar, { y: button.offsetTop, height: button.offsetHeight, duration: 0.45, ease: "power3.out" })
  }, { dependencies: [active, wide, reduced] })
  const items = dict.services.items
  const current = items[active] ?? items[0]

  function move(index: number) {
    const next = (index + items.length) % items.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      move(index + 1)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      move(index - 1)
    } else if (event.key === "Home") {
      event.preventDefault()
      move(0)
    } else if (event.key === "End") {
      event.preventDefault()
      move(items.length - 1)
    }
  }

  return (
    <section id="services" className="scroll-mt-24 px-5 py-24 sm:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <h2 className="max-w-[14ch] text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1.05] text-paper">{dict.services.title}</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{dict.services.lead}</p>
        </Reveal>
        {wide ? (
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div ref={listRef} role="tablist" aria-orientation="vertical" className="relative flex flex-col">
              <span ref={barRef} className="absolute start-0 top-0 h-12 w-0.5" style={{ background: "linear-gradient(#E14329,#F9A226)" }} aria-hidden="true" />
              {items.map((item, index) => {
                const selected = index === active
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabs.current[index] = node
                    }}
                    id={`service-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="service-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`flex items-baseline gap-4 border-b border-paper/10 py-4 text-start ${
                      selected ? "text-paper" : "text-muted hover:text-paper"
                    }`}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => onTabKey(event, index)}
                  >
                    <span className="wordmark text-sm text-amber">{String(index + 1).padStart(2, "0")}</span>
                    <span className={`font-semibold ${selected ? "text-xl sm:text-2xl" : "text-base"}`}>{item.title}</span>
                  </button>
                )
              })}
            </div>
            <ServicePanel item={current} index={active} />
          </div>
        ) : (
          <div className="mt-8 divide-y divide-paper/10 border-y border-paper/10">
            {items.map((item, index) => {
              const selected = index === active
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-4 py-4 text-start"
                    aria-expanded={selected}
                    aria-controls={`service-acc-${item.id}`}
                    onClick={() => setActive(index)}
                  >
                    <span className="wordmark text-sm text-amber">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-lg text-paper">{item.title}</span>
                  </button>
                  {selected && (
                    <div id={`service-acc-${item.id}`} className="pb-6">
                      <p className="max-w-xl leading-8 text-muted">{item.summary}</p>
                      <div className="mt-4">
                        <ServiceDiagram id={item.id} />
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

function ServicePanel({ item, index }: { item: { id: string; title: string; summary: string }; index: number }) {
  const reduced = usePrefersReducedMotion()
  const panel = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (reduced || !panel.current) return
    gsap.fromTo(panel.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" })
  }, { dependencies: [item.id, reduced] })

  return (
    <div id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${item.id}`} className="relative lg:sticky lg:top-28">
      <p className="wordmark pointer-events-none absolute -top-10 end-0 text-8xl text-paper/10" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </p>
      <div ref={panel}>
        <h3 className="text-3xl text-paper sm:text-4xl">{item.title}</h3>
        <p className="mt-4 max-w-xl text-base leading-8 text-muted">{item.summary}</p>
        <div className="mt-6 bg-canvas p-4 ring-1 ring-paper/10">
          <ServiceDiagram id={item.id} />
        </div>
      </div>
    </div>
  )
}
