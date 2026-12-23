"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import socialData from "@/data/social.json";

const navItems = [
  { id: "projects", index: "01", label: "Work" },
  { id: "services", index: "02", label: "Services" },
  { id: "process", index: "03", label: "How I Work" },
  { id: "about", index: "04", label: "About" },
  { id: "experience", index: "05", label: "Experience" },
  { id: "contact", index: "06", label: "Contact" },
];

const MobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 220);
  };

  return (
    <div className="lg:hidden">
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 h-16 transition-colors duration-200",
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/60"
            : "bg-background/80 border-b border-border/30"
        )}
      >
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          className="min-h-[44px] inline-flex items-center gap-2 font-display text-sm font-semibold text-foreground"
          aria-label="Scroll to top"
        >
          <span>Dany Prastya</span>
          <span
            className="h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0"
            aria-hidden="true"
          />
        </button>

        {/* Labeled menu button — never a bare hamburger (antislop-layoutmobile) */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          className="min-h-[44px] px-3.5 inline-flex items-center gap-2 rounded-md border border-input text-xs font-medium text-foreground hover:bg-secondary/70 transition-colors"
          aria-label="Open navigation menu"
        >
          <span>Menu</span>
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xs bg-card border-l border-border flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between px-6 h-16 border-b border-border/60">
                  <span className="font-mono-meta text-xs text-muted-foreground">
                    INDEX // 2026
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-md border border-input text-xs font-medium text-foreground hover:bg-secondary/60 transition-colors"
                    aria-label="Close navigation menu"
                  >
                    <span>Close</span>
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="px-6 py-4 divide-y divide-border/40">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="w-full min-h-[50px] flex items-baseline justify-between py-2.5 text-left group"
                    >
                      <span className="font-display text-xl sm:text-2xl font-medium text-foreground group-hover:text-primary transition-colors">
                        {item.label}
                      </span>
                      <span className="font-mono-meta text-xs text-muted-foreground group-hover:text-primary transition-colors">
                        {item.index}
                      </span>
                    </button>
                  ))}
                </nav>
              </div>

              <div className="px-6 py-6 border-t border-border/60 space-y-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{socialData.personal.availability} · UTC+7</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <a
                    href={socialData.social.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={socialData.social.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNavigation;
