import { site } from "../config/site"

const links = [
  { label: "Facebook", href: site.facebook, icon: FacebookIcon },
  { label: "Instagram", href: site.instagram, icon: InstagramIcon },
  { label: "WhatsApp", href: site.whatsapp, icon: WhatsAppIcon },
]

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          aria-label={item.label}
          className="inline-flex size-11 items-center justify-center rounded-full text-paper ring-1 ring-paper/20 transition-colors hover:text-amber hover:ring-amber/60"
        >
          <item.icon />
        </a>
      ))}
    </div>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.5 8.5H17V5h-2.5C11.6 5 10 6.8 10 9.2V11H8v3h2v7h3v-7h2.4l.6-3H13V9.4c0-.5.4-.9 1.5-.9z"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3.2A8.7 8.7 0 0 0 4.6 16.3L3.4 20.6l4.4-1.1A8.8 8.8 0 1 0 12 3.2zm5 12.4c-.2.6-1.1 1-1.5 1.1-.4.1-.9.2-2.8-.6-2.3-1-3.8-3.3-3.9-3.4-.1-.2-1-1.3-1-2.4s.6-1.7.8-1.9c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 1.9.7 2s.1.3 0 .5c-.1.2-.2.3-.3.5l-.3.3c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.3.1.4-.1.1-.2.5-.6.7-.8.2-.2.3-.2.5-.1.2.1 1.3.6 1.5.7.2.1.3.2.4.3.1.3 0 .7-.2 1.2z"
      />
    </svg>
  )
}
