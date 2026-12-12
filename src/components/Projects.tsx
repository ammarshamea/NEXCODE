import { ProjectMock } from "./Mockups"
import { OutlineDigits } from "./OutlineDigits"
import { Reveal } from "./Reveal"
import { useLocale } from "../i18n/locale"

export function Projects() {
  const { dict } = useLocale()

  return (
    <section id="work" className="scroll-mt-24 px-5 py-12 sm:px-8 md:py-16 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <h2 className="section-title text-paper">{dict.projects.title}</h2>
          <p className="mt-5 max-w-xl leading-8 text-muted">{dict.projects.lead}</p>
        </Reveal>
        <div className="mt-16">
          {dict.projects.items.map((project, index) => (
            <article key={project.id} className="relative border-t border-paper/15 py-8 lg:py-12">
              <div className="relative grid items-center gap-8 lg:grid-cols-12">
                <Reveal className={index % 2 === 1 ? "lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
                  <OutlineDigits text={String(index + 1).padStart(2, "0")} />
                  <h3 className="mt-3 text-balance text-2xl text-paper sm:text-3xl" lang="en" dir="ltr">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-base text-amber">{project.kind}</p>
                  <p className="mt-4 max-w-xl leading-8 text-muted">{project.summary}</p>
                </Reveal>
                <Reveal delay={0.08} className={index % 2 === 1 ? "lg:col-span-6 lg:col-start-1 lg:row-start-1" : "lg:col-span-6 lg:col-start-7"}>
                  <ProjectMock id={project.id} alt={project.name} />
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
