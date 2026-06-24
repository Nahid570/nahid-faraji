import Link from "next/link";
import { StoreLinks } from "@/components/projects/StoreLinks";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm text-accent">{project.role}</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">
            {project.title}
          </h2>
          <p className="mt-1 text-sm text-muted">{project.client}</p>
          <p className="mt-4 text-muted">{project.summary}</p>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="shrink-0 text-sm font-medium text-accent transition-opacity group-hover:opacity-80"
        >
          View case study →
        </Link>
      </div>

      <StoreLinks links={project.links} className="mt-5" />

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 6).map((item) => (
          <span
            key={item}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
