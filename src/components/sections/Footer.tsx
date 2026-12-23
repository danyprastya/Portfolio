"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import socialData from "@/data/social.json";

const navLinks = [
  { index: "01", label: "Work", href: "#projects" },
  { index: "02", label: "Services", href: "#services" },
  { index: "03", label: "Process", href: "#process" },
  { index: "04", label: "About", href: "#about" },
  { index: "05", label: "Experience", href: "#experience" },
  { index: "06", label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border/60 bg-background">
      <div className="container-custom px-5 sm:px-8 md:px-12 lg:px-10 xl:px-14 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-border/40">
          <div className="space-y-1.5">
            <p className="font-display text-lg font-semibold text-foreground">
              Dany Prastya
            </p>
            <p className="text-sm text-muted-foreground">
              Full-stack web developer based in Bandung, Indonesia.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="font-mono-meta text-xs text-primary">
                  {link.index}
                </span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={socialData.social.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={socialData.social.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${socialData.personal.email}`}
              className="min-h-[44px] inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              <span>Email</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Dany Prastya
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="min-h-[44px] px-3.5 rounded-md border border-input bg-card text-xs font-medium text-foreground hover:border-primary hover:text-primary inline-flex items-center gap-2 transition-colors"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
