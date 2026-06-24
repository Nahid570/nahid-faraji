"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/constants";
import { isActiveNavLink } from "@/lib/navigation";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-8 text-sm sm:flex">
      {navLinks.map((link) => {
        const isActive = isActiveNavLink(pathname, link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative transition-colors hover:text-foreground ${
              isActive
                ? "font-medium text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-accent"
                : "text-muted"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
