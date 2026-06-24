import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Stack"
        title="Mobile Full Stack Toolkit"
        description="The technologies I use to ship React Native apps with reliable backends."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
              {group.category}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
