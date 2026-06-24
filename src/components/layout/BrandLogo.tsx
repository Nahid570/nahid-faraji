import Link from "next/link";
import { siteConfig } from "@/lib/constants";

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center font-mono text-sm tracking-tight"
      aria-label={siteConfig.name}
    >
      <span className="text-muted transition-colors group-hover:text-accent/80">
        {"<"}
      </span>
      <span className="px-0.5 font-medium text-foreground transition-colors group-hover:text-accent">
        {siteConfig.name}
      </span>
      <span className="text-muted transition-colors group-hover:text-accent/80">
        {" />"}
      </span>
    </Link>
  );
}
