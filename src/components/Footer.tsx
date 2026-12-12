import { BrandLockup } from "./Brand"
import { LogoMark } from "./LogoMark"
import { SocialLinks } from "./SocialLinks"
import { site } from "../config/site"
import { useLocale } from "../i18n/locale"

export function Footer() {
  const { dict, locale } = useLocale()

  return (
    <footer className="relative overflow-hidden border-t border-paper/10 px-4 py-10 sm:px-6 lg:px-8">
      <LogoMark motion="still" className="pointer-events-none absolute -bottom-24 end-0 h-auto w-56 opacity-[0.08] sm:w-72" />
      <div className="relative mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[1.3fr_0.7fr_0.8fr]">
        <div>
          <BrandLockup />
          <p className="mt-4 max-w-sm text-sm leading-7 text-muted">{dict.footer.blurb}</p>
        </div>
        <div>
          <h2 className="text-sm text-paper">{dict.footer.navigate}</h2>
          <ul className="mt-4 space-y-2">
            {dict.nav.map((item) => (
              <li key={item.id}>
                <a className="text-sm text-muted hover:text-paper" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm text-paper">{dict.footer.contact}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a className="break-all text-muted hover:text-paper" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            {site.phones.map((item) => (
              <li key={item.tel}>
                <a className="text-muted hover:text-paper" href={`tel:${item.tel}`}>
                  <span dir="ltr">{item.display}</span>
                </a>
              </li>
            ))}
            <li>
              <a className="text-muted hover:text-paper" href={site.map.url} target="_blank" rel="noreferrer">
                {site.location[locale]}
              </a>
            </li>
          </ul>
          <SocialLinks className="mt-5" />
        </div>
      </div>
      <p className="relative mx-auto mt-12 max-w-[1180px] text-sm text-muted">{dict.footer.rights}</p>
    </footer>
  )
}
