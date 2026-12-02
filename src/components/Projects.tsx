import { ProjectMock } from "./Mockups"
import { Reveal } from "./Reveal"
import { useLocale } from "../i18n/locale"

export function Projects() {
  const { dict } = useLocale()

  return (
    <section id="work" className="scroll-mt-24 px-5 py-24 sm:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <h2 className="max-w-[14ch] text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[1.05] text-paper">{dict.projects.title}</h2>
          <p className="mt-5 max-w-xl leading-8 text-muted">{dict.projects.lead}</p>
        </Reveal>
        <div className="mt-16">
          {dict.projects.items.map((project, index) => (
            <article key={project.id} className="relative overflow-hidden border-t border-paper/15 py-14 lg:py-20">
              <p className="wordmark pointer-events-none absolute -top-4 end-0 text-[22vw] leading-none text-paper/[0.07] lg:text-[14rem]" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div className="relative grid items-center gap-8 lg:grid-cols-12">
                <Reveal className={index % 2 === 1 ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
                  <p className="wordmark text-sm text-amber">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-4xl text-paper sm:text-5xl" lang="en" dir="ltr">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-base text-amber">{project.kind}</p>
                  <p className="mt-4 max-w-xl leading-8 text-muted">{project.summary}</p>
                </Reveal>
                <Reveal delay={0.08} className={index % 2 === 1 ? "lg:col-span-6 lg:col-start-1 lg:row-start-1" : "lg:col-span-6 lg:col-start-7"}>
                  <p className="mb-3 text-sm text-muted">{dict.projects.mockLabel}</p>
                  <ProjectMock id={project.id} />
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
