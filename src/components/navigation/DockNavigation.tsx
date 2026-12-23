"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { index: "01", title: "Work", href: "#projects", sectionId: "projects" },
  { index: "02", title: "Services", href: "#services", sectionId: "services" },
  { index: "03", title: "About", href: "#about", sectionId: "about" },
  { index: "04", title: "Contact", href: "#contact", sectionId: "contact" },
];

export function DockNavigation() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [localTime, setLocalTime] = useState<string>("--:-- WIB");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(`${formatted} WIB`);
      } catch {
        setLocalTime("UTC+7");
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
      setScrollProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...navItems.map((d) => d.sectionId)];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-38% 0px -45% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <header className="hidden lg:block fixed top-0 left-0 right-0 z-50 bg-background/92 backdrop-blur-md border-b border-border/60">
      <div className="container-custom px-12 xl:px-14 h-16 flex items-center justify-between gap-8">
        {/* Brand + live Bandung clock */}
        <div className="flex items-center gap-4">
          <Link
            href="#hero"
            className="font-display text-base font-semibold tracking-tight text-foreground hover:text-primary transition-colors py-2"
          >
            Dany Prastya
          </Link>
          <span className="text-border select-none" aria-hidden="true">
            /
          </span>
          <span className="font-mono-meta text-xs text-muted-foreground tabular-nums">
            Bandung, Indonesia
          </span>
        </div>

        {/* Indexed editorial scrollspy nav */}
        <nav aria-label="Primary navigation" className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "min-h-[44px] px-3.5 inline-flex items-center gap-1.5 rounded-md text-sm transition-colors",
                  isActive
                    ? "text-foreground font-medium bg-secondary/70"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                )}
              >
                <span
                  className={cn(
                    "font-mono-meta text-[11px]",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {item.index}
                </span>
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* Status + quick CTA */}
        <div className="flex items-center gap-4">
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0"
              aria-hidden="true"
            />
            <span>Available for work</span>
          </div>
          <Link
            href="#contact"
            className="min-h-[38px] px-4 py-1.5 inline-flex items-center rounded-md border border-input text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
          >
            Start a project
          </Link>
        </div>
      </div>

      {/* Hairline scroll-progress bar */}
      <div className="h-[1.5px] w-full bg-transparent overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-primary origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
