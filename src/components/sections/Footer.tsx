"use client";

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import Link from "next/link";
import socialData from "@/data/social.json";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: Github,
    href: socialData.social.github.url,
    label: "GitHub profile",
  },
  {
    icon: Linkedin,
    href: socialData.social.linkedin.url,
    label: "LinkedIn profile",
  },
  {
    icon: Mail,
    href: `mailto:${socialData.personal.email}`,
    label: "Send an email",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border/40 bg-background pb-20 lg:pb-24">
      <div className="container-custom px-5 sm:px-8 md:px-12 lg:px-10 xl:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">
              Dany Prastya
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Software engineer in Indonesia. Full-stack web applications,
              backend pipelines, and ongoing production support.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Sections</h4>
            <nav aria-label="Footer navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="min-h-[36px] py-1.5 inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-foreground">Elsewhere</h4>
            <div className="flex gap-3">
              {socialLinks
                .filter((s) => s.href)
                .map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="w-11 h-11 rounded-lg bg-secondary/50 border border-input flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Dany Prastya. Built with Next.js &amp; TypeScript.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-11 h-11 rounded-lg bg-secondary/50 border border-input flex items-center justify-center text-foreground hover:text-primary hover:border-primary transition-colors duration-200"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
