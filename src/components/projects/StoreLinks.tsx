import Link from "next/link";
import type { Project } from "@/data/projects";

type StoreLinksProps = {
  links: Project["links"];
  className?: string;
};

function GooglePlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M3.6 2.4c-.3.2-.6.6-.6 1.1v17c0 .5.3.9.6 1.1l.1.1 9.5-9.5v-.2L3.7 2.3l-.1.1z" />
      <path d="M14.8 12.8 5.1 21.5c.4.4 1 .5 1.6.1l10.8-6.2-2.7-2.6z" />
      <path d="M17.5 9.2 6.7 3c-.6-.4-1.2-.3-1.6.1l9.7 9.7 2.7-2.6z" />
      <path d="m19.2 10.7-2.3-1.3-2.9 2.9 2.9 2.9 2.3-1.3c1-.6 1-.9 1-1.6s0-1-.1-1.6z" />
    </svg>
  );
}

function AppStoreIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

const storeButtonClassName =
  "inline-flex h-9 items-center gap-2 rounded-full border border-border px-3 text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:bg-background hover:text-foreground";

export function StoreLinks({ links, className = "" }: StoreLinksProps) {
  if (!links.playStore && !links.appStore) {
    return null;
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links.playStore ? (
        <Link
          href={links.playStore}
          target="_blank"
          rel="noreferrer"
          aria-label="View on Google Play"
          className={storeButtonClassName}
        >
          <GooglePlayIcon />
          Google Play
        </Link>
      ) : null}

      {links.appStore ? (
        <Link
          href={links.appStore}
          target="_blank"
          rel="noreferrer"
          aria-label="View on App Store"
          className={storeButtonClassName}
        >
          <AppStoreIcon />
          App Store
        </Link>
      ) : null}
    </div>
  );
}
