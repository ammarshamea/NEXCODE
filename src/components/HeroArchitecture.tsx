import type { PointerEvent } from "react"
import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { gsap } from "../lib/gsap"
import { useMinWidth } from "../hooks/useMinWidth"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const core = { x: 360, y: 312 }
const nodes = [
  { id: "ERP", x: 168, y: 118, dur: "7.2s", delay: "0s" },
  { id: "AI", x: 378, y: 72, dur: "6.3s", delay: "-1s" },
  { id: "Cloud", x: 572, y: 136, dur: "7.8s", delay: "-2.1s" },
  { id: "Web", x: 608, y: 318, dur: "6.6s", delay: "-0.4s" },
  { id: "Mobile", x: 498, y: 512, dur: "8.1s", delay: "-1.6s" },
  { id: "Data", x: 206, y: 522, dur: "7s", delay: "-2.4s" },
  { id: "Security", x: 108, y: 328, dur: "7.5s", delay: "-0.8s" },
]

export function HeroArchitecture({ play }: { play: boolean }) {
  const wide = useMinWidth(1024)
  return wide ? <DesktopScene play={play} /> : <MobileScene play={play} />
}

function DesktopScene({ play }: { play: boolean }) {
  const reduced = usePrefersReducedMotion()
  const scene = useRef<HTMLDivElement>(null)
  const tilt = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!play || reduced) return
    const orbit = scene.current?.querySelector(".arch-orbit")
    if (!orbit) return
    gsap.from(".arch-line", { opacity: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" })
    gsap.from(".arch-node", { opacity: 0, duration: 0.5, stagger: 0.07, delay: 0.12, ease: "power2.out" })
    gsap.to(orbit, {
      rotation: 360,
      svgOrigin: `${core.x} ${core.y}`,
      duration: 32,
      repeat: -1,
      ease: "none",
    })
    nodes.forEach((node) => {
      const card = orbit.querySelector(`.arch-node[data-id="${node.id}"]`)
      if (!card) return
      gsap.to(card, {
        rotation: -360,
        svgOrigin: `${node.x} ${node.y}`,
        duration: 32,
        repeat: -1,
        ease: "none",
      })
    })
  }, { scope: scene, dependencies: [play, reduced] })

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || !play || event.pointerType !== "mouse" || !tilt.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    gsap.to(tilt.current, {
      rotateY: px * 8,
      rotateX: py * -6,
      duration: 0.7,
      ease: "power3.out",
      overwrite: "auto",
    })
  }

  return (
    <div
      ref={scene}
      className="w-full [perspective:900px]"
      onPointerMove={onMove}
      onPointerLeave={() => {
        if (!tilt.current) return
        gsap.to(tilt.current, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "power3.out", overwrite: "auto" })
      }}
    >
      <div ref={tilt} className="w-full">
        <svg viewBox="0 0 720 600" className="mx-auto h-auto w-full max-w-[34rem] lg:max-w-none" aria-hidden="true">
          <defs>
            <radialGradient id="hero-core" cx="40%" cy="38%" r="65%">
              <stop offset="0%" stopColor="#F9A226" />
              <stop offset="48%" stopColor="#F26E2B" />
              <stop offset="100%" stopColor="#E14329" />
            </radialGradient>
            <linearGradient id="hero-wire" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E14329" />
              <stop offset="55%" stopColor="#F26E2B" />
              <stop offset="100%" stopColor="#F9A226" />
            </linearGradient>
          </defs>
          <g className="arch-orbit">
            {nodes.map((node) => (
              <path
                key={node.id}
                className="arch-line flow"
                d={`M${core.x} ${core.y} L${node.x} ${node.y}`}
                fill="none"
                stroke="url(#hero-wire)"
                strokeWidth="1.25"
              />
            ))}
            {play && !reduced &&
              nodes.map((node, index) => (
                <circle key={`p-${node.id}`} r="3" fill="#F9A226">
                  <animateMotion dur={`${2.8 + index * 0.28}s`} repeatCount="indefinite" path={`M${core.x},${core.y} L${node.x},${node.y}`} />
                </circle>
              ))}
            {nodes.map((node) => (
              <g key={node.id} className="arch-node" data-id={node.id}>
                <rect x={node.x - 58} y={node.y - 16} width="116" height="32" rx="8" fill="var(--color-surface)" stroke="rgba(249,162,38,0.55)" />
                <circle className="core-pulse" cx={node.x - 40} cy={node.y} r="3" fill="#F9A226" />
                <text x={node.x + 6} y={node.y + 5} textAnchor="middle" fill="var(--color-paper)" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="600">
                  {node.id}
                </text>
              </g>
            ))}
          </g>
          <circle className="flow" cx={core.x} cy={core.y} r="86" fill="none" stroke="#F9A226" strokeOpacity="0.45" strokeWidth="1.25" />
          <circle className="flow" cx={core.x} cy={core.y} r="60" fill="none" stroke="#F26E2B" strokeOpacity="0.8" strokeWidth="1.4" style={{ animationDuration: "3.8s" }} />
          <circle className="core-pulse" cx={core.x} cy={core.y} r="34" fill="url(#hero-core)" />
        </svg>
      </div>
    </div>
  )
}

function MobileScene({ play }: { play: boolean }) {
  const reduced = usePrefersReducedMotion()
  const scene = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!play || reduced) return
    gsap.from(".arch-plate", { opacity: 0, y: 16, duration: 0.45, stagger: 0.07, ease: "power3.out" })
  }, { scope: scene, dependencies: [play, reduced] })

  return (
    <div ref={scene} className={`mx-auto w-full max-w-md ${play ? "is-live" : ""}`} aria-hidden="true">
      <div className="relative mx-auto mb-8 size-32">
        <span className="spin-slow absolute inset-0 rounded-full border border-dashed border-amber/50" />
        <span className="spin-rev absolute inset-3 rounded-full border border-orange/70" />
        <span
          className="core-pulse absolute inset-8 rounded-full"
          style={{ background: "radial-gradient(circle at 40% 38%, #F9A226, #F26E2B 46%, #E14329)" }}
        />
      </div>
      <div className="relative">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M50 4 L50 96" fill="none" stroke="#F26E2B" strokeWidth="0.7" className="flow" />
          {play && !reduced && (
            <circle r="1.4" fill="#F9A226">
              <animateMotion dur="3.6s" repeatCount="indefinite" path="M50 4 L50 96" />
            </circle>
          )}
        </svg>
        <ul className="relative grid grid-cols-2 gap-3">
          {nodes.map((node, index) => (
            <li
              key={node.id}
              className={`arch-plate node-float ${index === nodes.length - 1 ? "col-span-2 justify-self-center" : ""}`}
              style={{ ["--dur" as string]: node.dur, ["--delay" as string]: node.delay }}
            >
              <div className="relative flex min-w-36 items-center gap-2 rounded-xl bg-surface px-3 py-3 ring-1 ring-amber/40">
                <span className="core-pulse size-1.5 rounded-full bg-amber" />
                <span className="wordmark text-sm text-paper">{node.id}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
