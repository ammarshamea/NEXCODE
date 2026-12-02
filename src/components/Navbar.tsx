import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { BrandLockup } from "./Brand"
import { Button } from "./Button"
import { useLocale } from "../i18n/locale"

const sectionIds = ["top", "about", "services", "work", "method", "contact"]

export function Navbar() {
  const { dict, locale, setLocale } = useLocale()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("top")
  const closeRef = useRef<HTMLButtonElement>(null)
  const openRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      const marker = window.innerHeight * 0.3
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.getBoundingClientRect().top <= marker) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  function closeMenu() {
    setOpen(false)
    openRef.current?.focus()
  }

  function onDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault()
      closeMenu()
      return
    }
    if (event.key !== "Tab" || !dialogRef.current) return
    const items = dialogRef.current.querySelectorAll<HTMLElement>("a, button")
    const first = items[0]
    const last = items[items.length - 1]
    if (!first || !last) return
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors ${
        scrolled || open ? "border-paper/10 bg-canvas/80 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8">
        <a href="#top" className="rounded-full" aria-label="NEXCODE">
          <BrandLockup textClass="text-base sm:text-lg" />
        </a>
        <nav className="hidden items-center gap-5 xl:flex" aria-label="NEXCODE">
          {dict.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`relative pb-1 text-sm ${active === item.id ? "text-paper" : "text-muted hover:text-paper"}`}
            >
              {item.label}
              {active === item.id && (
                <span className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-red via-orange to-amber" />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden h-10 min-w-10 rounded-full px-3 text-sm text-paper ring-1 ring-paper/20 xl:inline-flex xl:items-center xl:justify-center"
            aria-label={dict.language}
            onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
          >
            {locale === "ar" ? "EN" : "ع"}
          </button>
          <div className="hidden xl:block">
            <Button href="#contact">{dict.ctaStart}</Button>
          </div>
          <button
            ref={openRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-paper ring-1 ring-paper/20 xl:hidden"
            aria-label={dict.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
      {open && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={dict.menuOpen}
          className="fixed inset-0 z-50 bg-canvas px-5 pt-5 xl:hidden"
          onKeyDown={onDialogKeyDown}
        >
          <div className="flex items-center justify-between">
            <BrandLockup textClass="text-base" />
            <button
              ref={closeRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-paper ring-1 ring-paper/20"
              aria-label={dict.menuClose}
              onClick={closeMenu}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-2">
            {dict.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="border-b border-paper/10 py-3 text-2xl text-paper"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a className="btn btn-primary" href="#contact" onClick={closeMenu}>
              {dict.ctaStart}
            </a>
            <button
              type="button"
              className="btn btn-ghost"
              aria-label={dict.language}
              onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
            >
              {locale === "ar" ? "EN" : "ع"}
            </button>
          </div>
        </div>
      )}
    </>
  )
}
