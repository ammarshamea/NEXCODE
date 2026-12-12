import { forwardRef, useId } from "react"

const GLYPHS: Record<string, string> = {
  "0": "M35 8H46C60 8 60 24 60 30V72C60 94 46 94 40 94H30C10 94 10 78 10 72V30C10 8 24 8 30 8H35",
  "1": "M22 30L36 8V96M16 96H54",
  "2": "M14 32C14 12 26 8 36 8H48C62 8 64 22 64 34V44L20 86C14 94 18 98 26 98H64",
  "3": "M14 24C14 8 28 8 36 8H46C60 8 62 20 62 30C62 44 50 50 40 50H26M40 50C58 50 64 62 64 76C64 96 50 98 40 98H26C12 98 10 86 10 78",
  "4": "M48 8V98M48 8L12 66H62",
  "5": "M58 10H18V46H42C60 46 62 58 62 70V80C62 98 48 98 38 98H24C12 98 10 88 10 80",
  "6": "M50 22C44 8 30 8 24 16C12 28 12 40 12 48V76C12 98 26 98 36 98H44C60 98 62 84 62 74V60C62 46 50 44 38 44H20",
  "7": "M12 12H60L30 98",
  "8": "M35 10C58 10 58 32 35 50C12 32 12 10 35 10M35 50C62 50 62 98 35 98C8 98 8 50 35 50",
  "9": "M18 84C24 98 40 98 46 88C58 76 58 64 58 56V30C58 10 44 10 34 10H24C10 10 8 24 8 34V48C8 62 20 64 32 64H50",
  "+": "M12 52H58M35 28V76",
}

export const OUTLINE_CELL = 76
export const OUTLINE_BOX = 108

export function OutlineGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#f4d56a" />
      <stop offset="38%" stopColor="#ff4f8b" />
      <stop offset="68%" stopColor="#7b6cff" />
      <stop offset="100%" stopColor="#3ec8ea" />
    </linearGradient>
  )
}

export function OutlineGlyphs({ text, gradientId }: { text: string; gradientId: string }) {
  return (
    <g fill="none" stroke={`url(#${gradientId})`} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      {text.split("").map((glyph, index) =>
        GLYPHS[glyph] ? (
          <path key={`${glyph}-${index}`} d={GLYPHS[glyph]} transform={`translate(${index * OUTLINE_CELL} 0)`} />
        ) : null,
      )}
    </g>
  )
}

type OutlineDigitsProps = {
  text: string
  label?: string
  className?: string
}

export const OutlineDigits = forwardRef<SVGSVGElement, OutlineDigitsProps>(function OutlineDigits(
  { text, label, className = "outline-digits" },
  ref,
) {
  const gradientId = `outline-stroke-${useId().replace(/:/g, "")}`
  const glyphs = text.split("").filter((glyph) => GLYPHS[glyph]).length

  return (
    <svg
      ref={ref}
      className={className}
      viewBox={`0 0 ${Math.max(glyphs, 1) * OUTLINE_CELL} ${OUTLINE_BOX}`}
      style={{ aspectRatio: `${Math.max(glyphs, 1) * OUTLINE_CELL} / ${OUTLINE_BOX}` }}
      role="img"
      aria-label={label ?? text}
    >
      <defs>
        <OutlineGradient id={gradientId} />
      </defs>
      <OutlineGlyphs text={text} gradientId={gradientId} />
    </svg>
  )
})
