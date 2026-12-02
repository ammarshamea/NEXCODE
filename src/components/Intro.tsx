import { useEffect, useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { useLocale } from "../i18n/locale"

export function Intro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) onDone()
  }, [reduced, onDone])

  if (reduced) return null
  return <IntroStage onReveal={onReveal} onDone={onDone} />
}

function IntroStage({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const { dict, locale } = useLocale()
  const finished = useRef(false)
  const revealRef = useRef(onReveal)
  const doneRef = useRef(onDone)
  revealRef.current = onReveal
  doneRef.current = onDone

  function finish() {
    if (finished.current) return
    finished.current = true
    doneRef.current()
  }

  useGSAP(() => {
    const node = root.current
    if (!node) return
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } })
    timelineRef.current = timeline
    timeline
      .from(".intro-mark", { scale: 0.72, opacity: 0, duration: 0.75 })
      .from(".intro-word", { y: 18, opacity: 0, duration: 0.42 }, "-=0.28")
      .from(".intro-tag", { opacity: 0, duration: 0.35 }, "-=0.18")
      .fromTo(".intro-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power1.inOut" }, "-=0.2")
      .add(() => revealRef.current())
      .to(node, { yPercent: -100, duration: 0.95, ease: "power4.inOut" })
      .add(finish)
    return () => timeline.kill()
  }, { scope: root })

  useEffect(() => {
    skipRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      timelineRef.current?.kill()
      finish()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-paper"
      role="dialog"
      aria-modal="true"
      aria-label={`NEXCODE. ${dict.intro.tagline}`}
    >
      <div className="relative flex flex-col items-center">
        <div className="intro-mark">
          <img src="/logo.svg" alt="" width="208" height="208" className="w-40 sm:w-52" />
        </div>
        <div className="intro-word wordmark mt-6 text-3xl text-ink sm:text-4xl">NEXCODE</div>
        <p className="intro-tag mt-2 text-sm text-ink/70" lang={locale}>
          {dict.intro.tagline}
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-ink/10" aria-hidden="true">
        <div className="intro-bar h-full origin-left" style={{ background: "linear-gradient(120deg,#E14329,#F26E2B 55%,#F9A226)" }} />
      </div>
      <button
        ref={skipRef}
        type="button"
        className="absolute bottom-6 end-6 text-sm font-semibold text-ink"
        onClick={() => {
          timelineRef.current?.kill()
          finish()
        }}
      >
        {dict.intro.enter}
      </button>
    </div>
  )
}
