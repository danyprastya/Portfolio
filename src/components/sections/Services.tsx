"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const services = [
  {
    number: "01",
    title: "Full-Stack Web Applications",
    description:
      "Need more than a static marketing page? I engineer web applications with real business logic behind them: role-based dashboards, booking and inventory systems, payment checkouts, and CMS-backed portals built on Next.js, TypeScript, and PostgreSQL.",
    deliverables: [
      "Web apps & client portals",
      "Operational dashboards",
      "Database & REST API design",
      "Auth & Stripe billing flows",
    ],
    cta: "Scope a web application",
  },
  {
    number: "02",
    title: "Workflow Automation & Applied AI",
    description:
      "When a team spends hours copying data between spreadsheets, chat apps, and internal tools, I replace that glue work with code. That includes n8n webhook pipelines, OCR and LLM document parsers, Telegram bots, and live telemetry dashboards for connected hardware.",
    deliverables: [
      "n8n & webhook pipelines",
      "OCR & LLM document extraction",
      "Custom bots & API integrations",
      "ESP32 & MQTT sensor dashboards",
    ],
    cta: "Automate a workflow",
  },
  {
    number: "03",
    title: "Existing Codebases & Production Support",
    description:
      "Not every engagement starts from an empty repository. I step into live applications to track down stubborn bugs, tighten slow database queries or frontend bottlenecks, ship new features, and keep cloud deployments healthy.",
    deliverables: [
      "Debugging & codebase cleanup",
      "Query & load-time tuning",
      "Incremental feature builds",
      "Deployment & server upkeep",
    ],
    cta: "Ask about an existing codebase",
  },
];

export default function Services() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="section-padding">
      <div className="container-custom max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="heading-lg text-foreground">Engineering services</h2>
          <p className="body-base mt-2 max-w-xl">
            Most of my contract and freelance engineering work falls into one of
            these three areas.
          </p>
        </motion.div>

        {/* Alternating layout — number swaps sides on md+ */}
        <div className="space-y-0">
          {services.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className={cn(
                  "flex flex-col md:flex-row items-start gap-8 md:gap-16",
                  "py-12 border-b border-border/40",
                  isEven && "md:flex-row-reverse"
                )}
              >
                {/* Large index number — subdued sage (#536e5d passes 3.34:1 large-text AA) */}
                <div className="flex-shrink-0 w-16 md:w-24" aria-hidden="true">
                  <span
                    className={cn(
                      "text-6xl md:text-8xl font-bold leading-none select-none tabular-nums text-[#536e5d]",
                      isEven && "md:text-right block"
                    )}
                  >
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base max-w-prose">
                    {service.description}
                  </p>

                  {/* Deliverable tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 text-xs rounded-md bg-secondary/60 text-secondary-foreground border border-border/50"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={scrollToContact}
                      className="min-h-[44px] inline-flex items-center text-sm font-medium text-primary hover:text-foreground underline underline-offset-4 decoration-primary/50 hover:decoration-foreground transition-colors"
                    >
                      {service.cta}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-12">
          <p className="text-sm text-muted-foreground">
            Working on a technical problem that doesn&apos;t neatly fit above?{" "}
            <button
              type="button"
              onClick={scrollToContact}
              className="min-h-[44px] inline-flex items-center text-foreground underline underline-offset-4 hover:text-primary transition-colors"
            >
              Send over the details.
            </button>{" "}
            If I&apos;m not the right engineer for it, I&apos;ll tell you upfront.
          </p>
        </div>
      </div>
    </section>
  );
}
