"use client";

import { motion } from "motion/react";

const services = [
  {
    number: "01",
    title: "Custom Web Applications",
    description:
      "When a template site isn't enough, I build full web applications tailored to how your business operates: booking and rental flows, admin dashboards, customer portals, and CMS-driven sites built on Next.js, TypeScript, and PostgreSQL.",
    deliverables: [
      "Full-stack web apps & portals",
      "Admin & operations dashboards",
      "Booking, checkout & Stripe flows",
      "Headless CMS setups (Sanity)",
    ],
    cta: "Discuss a web project",
  },
  {
    number: "02",
    title: "Workflow & AI Automation",
    description:
      "If your team spends hours copying numbers between chats, PDFs, and spreadsheets, basically all kinds of repetitive work. I connect those tools so the data moves on its own. That includes n8n webhooks, receipt and document OCR, custom Telegram bots, and live IoT sensor dashboards.",
    deliverables: [
      "n8n & webhook automations",
      "OCR & Gemini document parsing",
      "Custom Telegram & chat bots",
      "Live MQTT & IoT dashboards",
    ],
    cta: "Automate a workflow",
  },
  {
    number: "03",
    title: "Codebase Care & Maintenance",
    description:
      "Already have a live site or web app that feels sluggish, buggy, or hard to update? I jump into existing repositories to fix broken flows, speed up slow pages and queries, add new features, and keep deployments stable.",
    deliverables: [
      "Bug fixes & cleanup",
      "Page speed & query tuning",
      "New feature rollouts",
      "Hosting & deployment care",
    ],
    cta: "Get help with an existing app",
  },
];

export default function Services() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-padding border-b border-border/60 scroll-mt-16"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 cols: Sticky editorial section intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <span className="font-mono-meta text-xs text-primary block">
              02 / WHAT I DO
            </span>
            <h2 id="services-heading" className="heading-lg text-foreground">
              Where I usually step in
            </h2>
            <p className="body-base">
              Three areas where clients typically bring me on. Everything is
              scoped directly with me, without agency middlemen.
            </p>
            <div className="pt-2">
              <p className="text-sm text-muted-foreground">
                Need something outside this list?{" "}
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="min-h-[44px] inline-flex items-center text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  Ask anyway.
                </button>
                <br />PS: As long as it&apos;s related to tech stuff
              </p>
            </div>
          </div>

          {/* Right 8 cols: Ruled capabilities ledger */}
          <div className="lg:col-span-8 divide-y divide-border/60 border-t border-b border-border/60">
            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
                className="py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
              >
                {/* Index */}
                <div className="sm:col-span-2">
                  <span className="font-mono-meta text-sm text-primary">
                    /{service.number}
                  </span>
                </div>

                {/* Spec content */}
                <div className="sm:col-span-10 space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-[62ch]">
                      {service.description}
                    </p>
                  </div>

                  {/* 2x2 Ruled deliverables grid */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded bg-card/70 border border-border/60 text-xs sm:text-sm text-secondary-foreground"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <button
                      type="button"
                      onClick={scrollToContact}
                      className="min-h-[44px] inline-flex items-center text-sm font-medium text-primary hover:text-foreground underline underline-offset-4 decoration-primary/60 hover:decoration-foreground transition-colors"
                    >
                      {service.cta}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
