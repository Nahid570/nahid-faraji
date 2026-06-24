import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAllProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies of React Native apps built end-to-end.",
};

export default function ProjectsPage() {
  const publishedProjects = getAllProjects();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="Case studies"
        title="Projects"
        description="Production mobile apps — pick a project to read the full case study."
      />

      <div className="grid gap-6">
        {publishedProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
