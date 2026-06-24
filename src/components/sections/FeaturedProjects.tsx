import Link from "next/link";
import { StoreLinks } from "@/components/projects/StoreLinks";
import { getAllProjects, getFeaturedProjects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects();
  const totalProjects = getAllProjects().length;
  const hasMoreProjects = totalProjects > featuredProjects.length;

  return (
    <section className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Work"
        title="Featured projects"
        description="Production apps with real users — mobile UX, APIs, and deployment."
      />

      <div className="grid gap-6">
        {featuredProjects.map((project) => (
          <article
            key={project.slug}
            className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40 sm:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <h3 className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-2 text-muted">{project.summary}</p>
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="text-sm font-medium text-accent transition-opacity group-hover:opacity-80"
              >
                View case study →
              </Link>
            </div>

            <StoreLinks links={project.links} className="mt-5" />

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-80"
        >
          {hasMoreProjects
            ? `View all ${totalProjects} projects`
            : "View all projects"}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
