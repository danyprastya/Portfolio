"use client";

import { motion } from "motion/react";
import { Download, ArrowDownRight } from "lucide-react";
import socialData from "@/data/social.json";

const ledgerMetrics = [
  {
    index: "01",
    value: "6+",
    label: "Shipped builds",
    detail: "Client platforms, dashboards & AI tools",
  },
  {
    index: "02",
    value: "2+ yrs",
    label: "In production",
    detail: "Tourism, construction & retail apps",
  },
  {
    index: "03",
    value: "Full-stack",
    label: "Single point of contact",
    detail: "Database, backend APIs & UI",
  },
  {
    index: "04",
    value: "< 24h",
    label: "Direct response",
    detail: "Based in Bandung, Indonesia · UTC+7",
  },
];

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 px-5 sm:px-8 md:px-12 lg:px-12 xl:px-14 border-b border-border/60"
    >
      <div className="container-custom">
        {/* Top editorial metadata strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 sm:pb-8 border-b border-border/50"
        >
          <span className="font-mono-meta text-xs text-muted-foreground">
            FULL-STACK WEB DEVELOPER / INDONESIA
          </span>
        </motion.div>

        {/* Split-alignment editorial statement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="py-10 sm:py-14 lg:py-16"
        >
          <h1 className="font-display font-semibold tracking-[-0.035em] leading-[1.03] text-[2.35rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6rem]">
            <span className="block text-foreground">
              I deliver web applications
            </span>
            <span className="block text-primary sm:pl-12 md:pl-24 lg:pl-36">
              that look sharp &amp; stay fast
            </span>
            <span className="block text-foreground">
              after launch day.
            </span>
          </h1>
        </motion.div>

        {/* Asymmetric 12-column editorial spread: Intro + Proof Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-8 sm:pt-10 border-t border-border/60 items-start"
        >
          {/* Left column: human voice + primary actions */}
          <div className="lg:col-span-5 space-y-7">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-[54ch]">
              I&apos;m <strong className="font-medium text-foreground">Dany Prastya</strong>, a web
              developer based in Bandung. I design and build custom web apps,
              operational dashboards, and automated workflows, taking care of
              both the backend logic and the interface your users interact with.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="btn-primary inline-flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <span>Explore selected work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="btn-secondary inline-flex items-center justify-center text-sm sm:text-base"
              >
                Get in touch
              </button>
{/* 
              <a
                href={socialData.personal.resume}
                download
                className="min-h-[46px] px-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>CV (PDF)</span>
              </a> */}
            </div>
          </div>

          {/* Right column: architectural 2x2 proof grid */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-border/60">
              {ledgerMetrics.map((item) => (
                <div
                  key={item.index}
                  className="p-5 sm:p-6 border-r border-b border-border/60 bg-card/40 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-meta text-xs text-muted-foreground">
                      {item.index}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.label}
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                      {item.value}
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
