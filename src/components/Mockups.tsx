import { images } from "../config/images"
import type { ProjectItem } from "../content/types"

const shots: Record<ProjectItem["id"], string> = images.projects

export function ProjectMock({ id, alt }: { id: ProjectItem["id"]; alt: string }) {
  return (
    <figure className="media-frame media-frame--project bg-surface">
      <img
        src={shots[id]}
        alt={alt}
        width={1200}
        height={750}
        loading="lazy"
        decoding="async"
      />
    </figure>
  )
}