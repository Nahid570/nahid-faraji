"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/constants";
import { isActiveNavLink } from "@/lib/navigation";

const MENU_DURATION_MS = 380;

function AnimatedMenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5" aria-hidden="true">
      <span
        className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
          open ? "top-[7px] rotate-45" : "top-0"
        }`}
      />
      <span
        className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
          open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
          open ? "top-[7px] -rotate-45" : "top-[14px]"
        }`}
      />
    </span>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }

    setVisible(false);
    const timer = window.setTimeout(() => setMounted(false), MENU_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!mounted || !open) {
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [mounted, open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-300 hover:bg-surface active:scale-95"
      >
        <AnimatedMenuIcon open={open} />
      </button>

      {mounted ? (
        <>
          <button
            type="button"
            aria-label="Close menu overlay"
            onClick={closeMenu}
            className={`fixed inset-0 top-16 z-40 bg-background/70 backdrop-blur-sm transition-opacity duration-300 ease-out motion-reduce:transition-none ${
              visible ? "opacity-100" : "opacity-0"
            }`}
          />

          <nav
            id="mobile-nav"
            className={`fixed inset-x-0 top-16 z-50 overflow-hidden border-b border-border bg-background px-6 py-6 shadow-lg transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              visible
                ? "translate-y-0 opacity-100"
                : "-translate-y-3 opacity-0"
            }`}
          >
            <ul className="space-y-1">
              {navLinks.map((link, index) => {
                const isActive = isActiveNavLink(pathname, link.href);

                return (
                <li
                  key={link.href}
                  className={`transition-all duration-300 ease-out motion-reduce:transition-none ${
                    visible
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-2 opacity-0"
                  }`}
                  style={{
                    transitionDelay: visible ? `${80 + index * 55}ms` : "0ms",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-xl px-3 py-3 text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-surface text-foreground"
                        : "text-muted hover:bg-surface active:bg-surface"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
                );
              })}
            </ul>

            <div
              className={`mt-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
              style={{
                transitionDelay: visible
                  ? `${80 + navLinks.length * 55}ms`
                  : "0ms",
              }}
            >
              <Link
                href="/contact"
                onClick={closeMenu}
                className="flex h-12 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background transition-opacity duration-200 hover:opacity-90 active:scale-[0.98]"
              >
                Hire me
              </Link>
            </div>
          </nav>
        </>
      ) : null}
    </div>
  );
}
