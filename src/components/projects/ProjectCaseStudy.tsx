import type { Project } from "@/data/projects";
import { StoreLinks } from "@/components/projects/StoreLinks";

type ProjectCaseStudyProps = {
  project: Project;
};

function CaseStudySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-6 sm:p-10">
      <div className="flex flex-col gap-4 border-b border-border pb-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-accent">{project.role}</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight">
            {project.title}
          </h2>
          <p className="mt-2 text-sm text-muted">{project.client}</p>
        </div>

        <StoreLinks links={project.links} />
      </div>

      <p className="mt-8 max-w-3xl text-lg leading-8 text-muted">
        {project.summary}
      </p>

      <CaseStudySection title="Problem">
        <p className="max-w-3xl leading-7 text-muted">{project.problem}</p>
      </CaseStudySection>

      <CaseStudySection title="Solution">
        <p className="max-w-3xl leading-7 text-muted">{project.solution}</p>
      </CaseStudySection>

      <CaseStudySection title="Key features">
        <ul className="grid max-w-3xl gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2 text-sm leading-6 text-muted">
              <span className="text-accent">•</span>
              {feature}
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection title="Technical challenges">
        <ul className="max-w-3xl space-y-2">
          {project.challenges.map((challenge) => (
            <li key={challenge} className="text-sm leading-6 text-muted">
              • {challenge}
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection title="Outcomes">
        <ul className="max-w-3xl space-y-2">
          {project.outcomes.map((outcome) => (
            <li key={outcome} className="text-sm leading-6 text-muted">
              • {outcome}
            </li>
          ))}
        </ul>
      </CaseStudySection>

      <CaseStudySection title="Stack">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted"
            >
              {item}
            </span>
          ))}
        </div>
      </CaseStudySection>
    </article>
  );
}
