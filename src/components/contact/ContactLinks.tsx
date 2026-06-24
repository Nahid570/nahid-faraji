import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/constants";

type ContactLinkItem = {
  label: string;
  href: string;
  text: string;
  external: boolean;
  download?: string;
  icon: ReactNode;
};

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5H4.5a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 4.126 0 2.063 2.063 0 0 1-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function ResumeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 18H15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 15 4.5H8.25A2.25 2.25 0 0 0 6 6.75v11.25A2.25 2.25 0 0 0 8.25 20.25Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 10h10M11 6l4 4-4 4" />
    </svg>
  );
}

const contactLinks: ContactLinkItem[] = [
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    text: siteConfig.email,
    external: false,
    icon: <MailIcon />,
  },
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    text: "Connect on LinkedIn",
    external: true,
    icon: <LinkedInIcon />,
  },
  {
    label: "GitHub",
    href: siteConfig.links.github,
    text: "View GitHub profile",
    external: true,
    icon: <GitHubIcon />,
  },
  {
    label: "Resume",
    href: siteConfig.links.resume,
    text: "Download nahid-faraji-resume.pdf",
    external: false,
    download: "nahid-faraji-resume.pdf",
    icon: <ResumeIcon />,
  },
];

export function ContactLinks() {
  return (
    <div className="min-w-0 rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Direct links</h2>
          <p className="mt-1 text-sm text-muted">
            Reach out directly — I usually reply within 24 hours.
          </p>
        </div>
        <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 mt-2" title="Available" />
      </div>

      <ul className="mt-6 space-y-3">
        {contactLinks.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
              download={link.download}
              className="group flex min-w-0 items-center gap-4 rounded-xl border border-border bg-background/50 p-4 transition-all duration-200 hover:border-accent/40 hover:bg-background"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent transition-colors group-hover:border-accent/30 group-hover:bg-accent/10">
                {link.icon}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{link.label}</span>
                <span className="mt-0.5 block truncate text-sm text-muted transition-colors group-hover:text-foreground">
                  {link.text}
                </span>
              </span>

              <span className="shrink-0 text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent">
                <ArrowIcon />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-6 wrap-break-word border-t border-border pt-5 text-sm leading-6 text-muted">
        <span className="font-medium text-foreground">{siteConfig.location}</span>
        <br />
        {siteConfig.remoteAvailability}
      </p>
    </div>
  );
}
