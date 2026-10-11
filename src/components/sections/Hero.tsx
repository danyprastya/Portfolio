"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";
import socialData from "@/data/social.json";

const AnimatedCounter = ({
  end,
  suffix = "",
  duration = 2000,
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

  return <span>{count}{suffix}</span>;
};

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
    >
      {/* Ambient bg — very faint, not overstimulating */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[32rem] h-[32rem] rounded-full bg-primary/[0.04] blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/3 w-[24rem] h-[24rem] rounded-full bg-primary/[0.03] blur-[140px]" />
      </div>

      <div className="relative z-10 container-custom section-padding text-center max-w-4xl mx-auto">
        <div className="space-y-8">

          {/* Availability badge — first thing they see */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border/40 bg-secondary/30 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {socialData.personal.availability}
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.25]">
              <span className="text-foreground">I build things</span>
              <br />
              <span className="text-primary">that stay built.</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Software Engineer based in Indonesia. I write the backend, wire up
              the frontend, and ship it. No handoff needed.
            </p>
          </motion.div>

          {/* Stats — 2x2 on mobile, single row on sm+ */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-sm sm:max-w-none mx-auto"
          >
            {[
              { end: 10, suffix: "+", label: "Projects shipped" },
              { end: 2, suffix: "+", label: "Years building" },
              { end: 15, suffix: "+", label: "Technologies" },
              { end: 24, suffix: "h", label: "Avg. response" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-2xl sm:text-3xl font-bold text-foreground tabular-nums">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} duration={2000} startDelay={400 + i * 100} />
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
            className="flex flex-col items-center gap-3"
          >
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center">
              <button
                onClick={() => scrollToSection("projects")}
                className="btn-primary group inline-flex items-center justify-center gap-2 w-full sm:w-auto text-base"
              >
                View my work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="btn-secondary inline-flex items-center justify-center gap-2 w-full sm:w-auto text-base"
              >
                Get in touch
              </button>
            </div>

            <a
              href={socialData.personal.resume}
              download
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              or download my CV
            </a>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={() => scrollToSection("about")}
          className="flex flex-col items-center gap-1 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
          aria-label="Scroll to about section"
        >
          <span className="text-xs">Scroll</span>
          <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-current">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
