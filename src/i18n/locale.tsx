import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { ar } from "../content/ar"
import { en } from "../content/en"
import type { Dictionary, Locale } from "../content/types"
import { site } from "../config/site"

type LocaleValue = {
  locale: Locale
  dir: "rtl" | "ltr"
  dict: Dictionary
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleValue | null>(null)

function readLocale(): Locale {
  if (typeof window === "undefined") return "ar"
  const stored =
    window.localStorage.getItem("premium-locale") ?? window.localStorage.getItem("nexcode-locale")
  return stored === "en" ? "en" : "ar"
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readLocale)
  const dict = locale === "ar" ? ar : en
  const dir = locale === "ar" ? "rtl" : "ltr"

  useLayoutEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = dir
    document.title = dict.meta.title
    setMeta("description", dict.meta.description)
    setMeta("og:title", dict.meta.title, true)
    setMeta("og:description", dict.meta.description, true)
    setMeta("og:locale", dict.meta.ogLocale, true)
    if (site.siteUrl) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement("link")
        link.rel = "canonical"
        document.head.appendChild(link)
      }
      link.href = site.siteUrl
      setMeta("og:url", site.siteUrl, true)
    }
  }, [locale, dir, dict])

  const value = useMemo<LocaleValue>(
    () => ({
      locale,
      dir,
      dict,
      setLocale: (next) => {
        setLocaleState(next)
        window.localStorage.setItem("premium-locale", next)
      },
    }),
    [locale, dir, dict],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error("useLocale must be used within LocaleProvider")
  return value
}

function setMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`
  const node = document.querySelector(selector)
  if (node) node.setAttribute("content", content)
}
