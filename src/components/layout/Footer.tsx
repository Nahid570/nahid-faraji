import Link from "next/link";
import { siteConfig } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {siteConfig.name}. {siteConfig.availability}.
        </p>

        <div className="flex items-center gap-6">
          <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
            GitHub
          </Link>
          <Link
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </Link>
          <Link
            href={siteConfig.links.resume}
            download="nahid-faraji-resume.pdf"
          >
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}
