"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Custom web apps that load fast and look right on every device. From landing pages to full dashboards with auth, data, and admin panels.",
    deliverables: [
      "Responsive websites",
      "Admin dashboards",
      "E-commerce stores",
      "Company profiles",
    ],
  },
  {
    number: "02",
    title: "AI Automation",
    description:
      "Automate the repetitive parts of your workflow. Connect your tools, process data automatically, and free up time for the work that actually matters.",
    deliverables: [
      "n8n workflow automation",
      "AI-powered data processing",
      "Chatbot integrations",
      "OCR & document parsing",
    ],
  },
  {
    number: "03",
    title: "Maintenance & Support",
    description:
      "Keep existing software running properly. Bug fixes, performance audits, and feature additions. You don't have to manage it yourself.",
    deliverables: [
      "Bug fixes & patches",
      "Performance audits",
      "Feature additions",
      "Hosting & deployment",
    ],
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
          <h2 className="heading-lg text-foreground">What I build</h2>
          <p className="body-base mt-2 max-w-lg">
            Three things I do well. If your project fits, reach out.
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
                  "py-12 border-b border-border/30",
                  isEven && "md:flex-row-reverse"
                )}
              >
                {/* Large number — alternates left/right */}
                <div className="flex-shrink-0 w-16 md:w-24">
                  <span
                    className={cn(
                      "text-6xl md:text-8xl font-bold leading-none select-none tabular-nums text-primary/20",
                      isEven && "md:text-right block"
                    )}
                  >
                    {service.number}
                  </span>
                </div>

                {/* Content — stays left-aligned always */}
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
                        className="px-3 py-1 text-xs rounded-md bg-secondary/60 text-secondary-foreground border border-border/40"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/70 transition-colors pt-1"
                  >
                    Get a quote
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-12">
          <p className="text-sm text-muted-foreground">
            Not seeing what you need?{" "}
            <button
              onClick={scrollToContact}
              className="text-foreground underline underline-offset-2 hover:text-primary transition-colors"
            >
              Reach out anyway.
            </button>{" "}
            I might know someone who can help.
          </p>
        </div>

      </div>
    </section>
  );
}
