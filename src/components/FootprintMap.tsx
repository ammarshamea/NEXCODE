import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import { OUTLINE_BOX, OUTLINE_CELL, OutlineDigits, OutlineGlyphs, OutlineGradient } from "./OutlineDigits"
import { gsap } from "../lib/gsap"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const lands = [
  "M98.7 94 L129.7 88 L165.6 90 L194.2 118 L201.4 132 L203.8 148 L220.5 164 L237.2 182 L249.2 188 L268.3 198 L285 198 L292.2 188 L306.5 180 L308.9 168 L318.4 160 L332.8 146 L339.9 140 L332.8 134 L313.7 136 L289.8 132 L273.1 122 L261.1 106 L232.4 94 L189.4 90 L141.7 86 L103.4 92 Z",
  "M308.9 212 L316.1 218 L332.8 206 L351.9 214 L375.8 222 L385.3 230 L404.4 238 L409.2 246 L416.4 250 L406.8 262 L404.4 274 L385.3 282 L375.8 294 L361.4 306 L347.1 314 L337.6 326 L328 334 L320.8 334 L318.4 322 L323.2 310 L318.4 266 L308.9 242 L306.5 228 L311.3 214 Z",
  "M485.7 158 L478.5 154 L478.5 144 L480.9 128 L485.7 114 L495.2 112 L511.9 106 L523.9 102 L538.2 92 L557.3 88 L571.7 92 L566.9 110 L571.7 122 L566.9 140 L562.1 148 L552.6 156 L538.2 158 L523.9 156 L509.6 158 L497.6 158 Z",
  "M476.1 122 L480.9 114 L488.1 113 L495.2 128 L488.1 130 Z",
  "M459.4 188 L461.8 202 L459.4 206 L466.6 218 L480.9 222 L500 220 L519.1 222 L523.9 226 L521.5 242 L528.7 254 L533.4 274 L543 286 L547.8 298 L562.1 298 L576.4 288 L583.6 270 L595.6 260 L600.3 234 L605.1 226 L621.8 206 L602.7 208 L595.6 202 L586 194 L576.4 170 L559.7 166 L547.8 166 L528.7 158 L523.9 156 L504.8 158 L488.1 160 L480.9 162 L466.6 174 L459.4 186 Z",
  "M562.1 150 L566.9 158 L576.4 166 L581.2 168 L586 158 L595.6 148 L605.1 150 L614.7 146 L619.4 150 L629 156 L633.8 174 L638.6 180 L643.3 180 L648.1 180 L657.7 180 L662.4 182 L667.2 186 L672 190 L683.9 214 L691.1 218 L691.1 210 L703.1 198 L710.2 186 L719.8 186 L731.7 194 L738.9 214 L748.4 226 L758 226 L760.4 214 L748.4 206 L743.7 198 L758 190 L767.6 186 L786.7 182 L791.4 170 L791.4 158 L805.8 162 L815.3 162 L834.4 158 L839.2 146 L834.4 138 L824.9 134 L815.3 144 L805.8 150 L801 154 L786.7 158 L772.3 154 L762.8 150 L758 134 L748.4 126 L738.9 130 L729.3 126 L715 130 L705.4 134 L691.1 130 L672 122 L657.7 118 L643.3 118 L629 126 L619.4 138 L605.1 138 L595.6 142 L586 140 L576.4 138 L566.9 146 Z",
  "M772.3 274 L791.4 266 L805.8 258 L824.9 254 L839.2 254 L848.8 262 L858.3 274 L858.3 286 L848.8 302 L839.2 306 L824.9 302 L810.6 294 L796.2 298 L777.1 298 L772.3 286 Z",
  "M385.3 110 L394.9 102 L404.4 94 L414 86 L433.1 82 L447.4 82 L452.2 90 L442.7 98 L423.6 106 L404.4 110 L390.1 110 Z",
]

const marks = [
  { x: 619.4, y: 182, lx: 619.4, ly: 206 },
  { x: 265.9, y: 152, lx: 265.9, ly: 134 },
  { x: 676.8, y: 182, lx: 708, ly: 176 },
  { x: 586.5, y: 163, lx: 552, ly: 150 },
  { x: 523.9, y: 130, lx: 500, ly: 108 },
]

export function FootprintMap({ labels }: { labels: string[] }) {
  const root = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(() => {
    const paths = gsap.utils.toArray<SVGPathElement>(".map-land")
    if (reduced) return
    paths.forEach((path) => {
      const length = path.getTotalLength()
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
    })
    gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 1.7,
      stagger: 0.08,
      ease: "power2.out",
      scrollTrigger: { trigger: root.current, start: "top 84%", once: true },
    })
  }, { scope: root, dependencies: [reduced] })

  return (
    <div ref={root} className="mt-14">
      <div dir="ltr">
      <svg viewBox="0 0 1000 430" className="is-live h-auto w-full" aria-hidden="true">
        <defs>
          <linearGradient id="map-route" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E14329" />
            <stop offset="55%" stopColor="#F26E2B" />
            <stop offset="100%" stopColor="#F9A226" />
          </linearGradient>
          <OutlineGradient id="map-outline" />
        </defs>
        <g stroke="rgba(255,249,244,0.08)" strokeWidth="1">
          {[90, 150, 210, 270, 330].map((y) => (
            <line key={y} x1="40" x2="960" y1={y} y2={y} />
          ))}
          {[160, 340, 520, 700, 880].map((x) => (
            <line key={x} y1="40" y2="390" x1={x} x2={x} />
          ))}
        </g>
        {lands.map((d) => (
          <path key={d} className="map-land" d={d} fill="#211B2A" stroke="#A7A1AB" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        ))}
        <path
          d="M265.9 152 C400 96 470 96 523.9 130 L586.5 163 L619.4 182 L676.8 182"
          fill="none"
          stroke="url(#map-route)"
          strokeWidth="1.4"
          className="flow"
        />
        {marks.map((mark, index) => (
          <g key={labels[index] ?? index}>
            <circle className="core-pulse" cx={mark.x} cy={mark.y} r="11" fill="none" stroke="#F9A226" strokeWidth="1.2" />
            <circle cx={mark.x} cy={mark.y} r="4.5" fill="#F26E2B" />
            <MapIndex x={mark.lx} y={mark.ly} text={String(index + 1).padStart(2, "0")} />
          </g>
        ))}
      </svg>
      </div>
      <ol className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        {labels.map((label, index) => (
          <li key={label} className="flex items-center gap-2">
            <OutlineDigits className="outline-digits outline-digits-sm" text={String(index + 1).padStart(2, "0")} />
            <span className="text-base text-paper">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function MapIndex({ x, y, text }: { x: number; y: number; text: string }) {
  const scale = 24 / OUTLINE_BOX
  const width = text.length * OUTLINE_CELL * scale
  const height = OUTLINE_BOX * scale

  return (
    <g transform={`translate(${x - width / 2} ${y - height / 2}) scale(${scale})`}>
      <OutlineGlyphs text={text} gradientId="map-outline" />
    </g>
  )
}
