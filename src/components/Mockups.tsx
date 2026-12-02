import type { ProjectItem } from "../content/types"

const shots: Record<ProjectItem["id"], string> = {
  pos: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80",
  menu: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80",
  shop: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
  delivery: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=80",
}

export function ProjectMock({ id, alt }: { id: ProjectItem["id"]; alt: string }) {
  return (
    <figure className="media-frame bg-surface">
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
