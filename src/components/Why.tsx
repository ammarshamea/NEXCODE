import { OutlineDigits } from "./OutlineDigits"
import { Reveal } from "./Reveal"
import { useLocale } from "../i18n/locale"

export function Why() {
  const { dict } = useLocale()

  return (
    <section className="px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className="mx-auto max-w-[1180px]">
        <h2 className="section-title text-paper">{dict.why.title}</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {dict.why.items.map((item, index) => (
            <Reveal key={item.title}>
              <article className="h-full rounded-2xl bg-surface p-6 ring-1 ring-paper/10 sm:p-8">
                <OutlineDigits text={String(index + 1).padStart(2, "0")} />
                <h3 className="mt-4 text-balance text-xl text-paper sm:text-2xl">{item.title}</h3>
                <p className="mt-3 text-base leading-8 text-muted">{item.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
