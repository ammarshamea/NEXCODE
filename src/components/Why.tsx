import { Reveal } from "./Reveal"
import { useLocale } from "../i18n/locale"

export function Why() {
  const { dict } = useLocale()

  return (
    <section className="px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <h2 className="text-3xl font-semibold text-paper sm:text-5xl">{dict.why.title}</h2>
        <div className="mt-12 divide-y divide-paper/10 border-y border-paper/10">
          {dict.why.items.map((item, index) => (
            <Reveal key={item.title}>
              <article className={`grid gap-4 py-8 md:grid-cols-[8rem_1fr] md:py-12 ${index % 2 ? "md:ps-[8%]" : "md:pe-[6%]"}`}>
                <p className="wordmark text-5xl text-amber/80 sm:text-6xl">{String(index + 1).padStart(2, "0")}</p>
                <div>
                  <h3 className="text-3xl text-paper sm:text-5xl">{item.title}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-8 text-muted">{item.summary}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
