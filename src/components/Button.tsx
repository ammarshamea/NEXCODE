import type { ReactNode } from "react"
import { Magnetic } from "./Magnetic"

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string
  children: ReactNode
  variant?: "primary" | "ghost"
}) {
  return (
    <Magnetic>
      <a className={variant === "primary" ? "btn btn-primary" : "btn btn-ghost"} href={href}>
        {children}
      </a>
    </Magnetic>
  )
}
