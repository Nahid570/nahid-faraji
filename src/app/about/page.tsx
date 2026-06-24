import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "5+ years building production React Native apps end-to-end — from architecture and APIs to App Store release.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="About"
        title="Building mobile products end-to-end"
        description="5+ years building and scaling production mobile applications used by thousands of users."
      />

      <div className="max-w-3xl space-y-6 text-base leading-8 text-muted">
        <p>
          I&apos;m a {siteConfig.title}, specializing in React Native,
          TypeScript, Node.js, and PostgreSQL/MongoDB.
        </p>
        <p>
          Over the past 5+ years, I&apos;ve worked across insurance,
          healthcare, and AI-driven products, taking applications from concept to
          App Store and Play Store release. My experience covers the entire
          product lifecycle — architecture, mobile development, backend APIs,
          database design, integrations, deployment, and long-term maintenance.
        </p>
        <p>
          Currently, I help build and maintain production systems serving
          thousands of active users while ensuring performance, reliability, and
          scalability.
        </p>
        <p>
          I enjoy working with startups and product teams that need someone who
          can own features end-to-end, move quickly, and ship high-quality
          software. Based in {siteConfig.location}, {siteConfig.remoteAvailability.toLowerCase()}
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-accent">
              {group.category}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
