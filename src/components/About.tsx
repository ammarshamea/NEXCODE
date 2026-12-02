import { Reveal } from "./Reveal"
import { useLocale } from "../i18n/locale"

export function About() {
  const { dict } = useLocale()
  const about = dict.about

  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden px-5 py-12 sm:px-8 md:py-16 lg:px-12">
      <div className="relative mx-auto max-w-[1180px]">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:gap-12">
          <div className="min-w-0">
            <Reveal>
              <h2 className="section-title text-paper">{about.title}</h2>
            </Reveal>
            <Reveal>
              <p className="mt-5 text-lg leading-8 text-paper">{about.lead}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-4 max-w-2xl text-base leading-8 text-muted">{about.body}</p>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <figure className="media-frame">
              <img
                src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80"
                alt={dict.about.imageAlt}
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </Reveal>
        </div>
        <div className="engine-line is-live mt-12" aria-hidden="true" />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <Reveal>
            <p className="wordmark text-sm text-amber">01</p>
            <h3 className="mt-3 text-2xl text-paper sm:text-3xl">{about.visionTitle}</h3>
            <p className="mt-4 max-w-md text-base leading-8 text-muted">{about.vision}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="wordmark text-sm text-amber">02</p>
            <h3 className="mt-3 text-2xl text-paper sm:text-3xl">{about.missionTitle}</h3>
            <p className="mt-4 max-w-md text-base leading-8 text-muted">{about.mission}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
