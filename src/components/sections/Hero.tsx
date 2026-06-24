import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";

export function Hero() {
  return (
    <section className="py-20 sm:py-28">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
        <div>
          <div className="hero-reveal hero-reveal-delay-1 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {siteConfig.availability}
          </div>

          <h1 className="hero-reveal hero-reveal-delay-2 mt-8 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.1]">
            {siteConfig.title}
          </h1>

          <p className="hero-reveal hero-reveal-delay-3 mt-6 max-w-2xl text-lg leading-8 text-muted">
            {siteConfig.description}
          </p>

          <div className="hero-reveal hero-reveal-delay-4 mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              View projects
            </Link>
            <Link
              href={siteConfig.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:bg-surface"
            >
              Download resume
            </Link>
          </div>

          <div className="hero-reveal hero-reveal-delay-5 mt-8 space-y-1 text-sm text-muted">
            <p>{siteConfig.location}</p>
            <p>{siteConfig.remoteAvailability}</p>
          </div>
        </div>

        <div className="hero-reveal-right hero-reveal-delay-6 relative mx-auto shrink-0 lg:mx-0 lg:pt-6">
          <div
            aria-hidden="true"
            className="hero-avatar-glow absolute inset-0 rounded-full bg-accent/20 blur-2xl"
          />
          <Image
            src={siteConfig.image}
            alt={siteConfig.name}
            width={200}
            height={200}
            priority
            className="hero-avatar relative z-10 h-[180px] w-[180px] rounded-full border border-border object-cover object-top shadow-lg shadow-accent/10 sm:h-[200px] sm:w-[200px]"
          />
        </div>
      </div>
    </section>
  );
}
