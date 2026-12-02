import type { ReactNode } from "react"
import { Magnetic } from "./Magnetic"

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
}: {
  href: string
  children: ReactNode
  variant?: "primary" | "ghost"
  size?: "md" | "sm"
}) {
  const tone = variant === "primary" ? "btn btn-primary" : "btn btn-ghost"
  return (
    <Magnetic>
      <a className={size === "sm" ? `${tone} btn-sm` : tone} href={href}>
        {children}
      </a>
    </Magnetic>
  )
}
