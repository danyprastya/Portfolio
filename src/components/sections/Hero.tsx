"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Download } from "lucide-react";
import socialData from "@/data/social.json";

const AnimatedCounter = ({
  end,
  suffix = "",
  duration = 1600,
  startDelay = 0,
}: {
  end: number;
  suffix?: string;
  duration?: number;
  startDelay?: number;
}) => {
  const [count, setCount] = useState(0);
  const hasStartedRef = useRef(false);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (hasStartedRef.current) return;
    const startAnimation = () => {
      hasStartedRef.current = true;
      let startTimestamp: number | undefined;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * end));
        if (progress < 1) animationRef.current = requestAnimationFrame(step);
      };
      animationRef.current = requestAnimationFrame(step);
    };
    const timeoutId = setTimeout(startAnimation, startDelay);
    return () => {
      clearTimeout(timeoutId);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [duration, end, startDelay]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen"
    >
      {/* Ambient bg — contained overflow so text zoom never clips */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/4 w-[32rem] h-[32rem] rounded-full bg-primary/[0.04] blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[24rem] h-[24rem] rounded-full bg-primary/[0.03] blur-[140px]" />
      </div>

      <div className="relative z-10 container-custom section-padding text-center max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Availability status — real state, static dot (no endless ping loop) */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md border border-border bg-secondary/40 text-sm text-secondary-foreground">
              <span
                className="inline-flex rounded-full h-2 w-2 bg-emerald-500 flex-shrink-0"
                aria-hidden="true"
              />
              <span>{socialData.personal.availability}</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="space-y-5"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.2]">
              <span className="text-foreground">I build software that holds up</span>
              <br />
              <span className="text-primary">in production.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I&apos;m Dany Prastya, a software engineer in Indonesia. I work across
              the stack on web applications, backend APIs, and automated workflows,
              taking systems from early schema design through deployment.
            </p>
          </motion.div>

          {/* Stats — 2x2 on mobile, single row on sm+ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-sm sm:max-w-2xl mx-auto pt-2"
          >
            {[
              { end: 10, suffix: "+", label: "Production builds" },
              { end: 2, suffix: "+", label: "Years in engineering" },
              { end: 15, suffix: "+", label: "Core stack tools" },
              { end: 24, suffix: "h", label: "Typical reply time" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                  <AnimatedCounter
                    end={stat.end}
                    suffix={stat.suffix}
                    duration={1600}
                    startDelay={300 + i * 90}
                  />
                </span>
                <span className="text-xs sm:text-sm text-muted-foreground mt-1 text-center leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="flex flex-col items-center gap-3 pt-1"
          >
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="btn-primary inline-flex items-center justify-center gap-2 w-full sm:w-auto text-base"
              >
                See shipped work
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="btn-secondary inline-flex items-center justify-center gap-2 w-full sm:w-auto text-base"
              >
                Discuss a project
              </button>
            </div>

            <a
              href={socialData.personal.resume}
              download
              className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue — static (no endless loop), AA contrast, >=44px tap target */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          className="min-h-[44px] min-w-[44px] px-3 flex flex-col items-center justify-center gap-1 text-muted-foreground hover:text-foreground transition-colors rounded-md"
          aria-label="Scroll to About section"
        >
          <span className="text-xs">About</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="text-current"
            aria-hidden="true"
          >
            <path
              d="M4 6L8 10L12 6"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
