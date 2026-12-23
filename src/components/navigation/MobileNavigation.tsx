"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Home, User, Layers, Briefcase, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "services", label: "Services", icon: Layers },
  { id: "projects", label: "Work", icon: Briefcase },
  { id: "contact", label: "Contact", icon: Mail },
];

const MobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll and listen for Escape key when menu is open (R-26, R-32)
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
    }, 250);
  };

  return (
    <div className="lg:hidden">
      {/* Sticky top bar */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-2 transition-all duration-300",
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/50"
            : "bg-transparent"
        )}
      >
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          className="min-h-[44px] px-1 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground tracking-wide"
          aria-label="Scroll to top"
        >
          <span>DP</span>
          <span className="text-muted-foreground font-normal text-xs">
            / Software Engineer
          </span>
        </button>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          className="w-11 h-11 flex items-center justify-center rounded-lg border border-transparent text-foreground hover:bg-secondary/60 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      {/* Slide-in overlay menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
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
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-card border-l border-border/50 flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-border/40">
                <div>
                  <p className="text-sm font-semibold text-foreground">Dany Prastya</p>
                  <p className="text-xs text-muted-foreground">Software Engineer</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-11 h-11 flex items-center justify-center rounded-lg border border-input text-foreground hover:bg-secondary/60 transition-colors"
                  aria-label="Close navigation menu"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1 px-4 py-6 space-y-1">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.22 }}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full min-h-[44px] flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                    {item.label}
                  </motion.button>
                ))}
              </nav>

              <div className="px-6 py-5 border-t border-border/40">
                <p className="text-xs text-muted-foreground">
                  Available for engineering work · UTC+7
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNavigation;
