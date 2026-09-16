"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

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
      "Keep existing software running properly. Bug fixes, performance audits, and feature additions — without you having to manage it yourself.",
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
          className="mb-14"
        >
          <h2 className="heading-lg text-foreground">What I build</h2>
          <p className="body-base mt-2 max-w-lg">
            Three things I do well. If your project fits, reach out.
          </p>
        </motion.div>

        {/* Numbered list — mobile-first */}
        <div className="space-y-12 sm:space-y-14">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex gap-6 sm:gap-10 group"
            >
              {/* Number */}
              <span className="text-5xl sm:text-6xl font-bold text-primary/20 leading-none flex-shrink-0 select-none tabular-nums mt-1">
                {service.number}
              </span>

              {/* Content */}
              <div className="flex-1 space-y-4">
                <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base max-w-prose">
                  {service.description}
                </p>

                {/* Deliverables as inline tags */}
                <div className="flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-xs rounded-full bg-secondary/60 text-secondary-foreground border border-border/40"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Get a quote
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 pt-10 border-t border-border/30">
          <p className="text-sm text-muted-foreground">
            Not seeing what you need?{" "}
            <button
              onClick={scrollToContact}
              className="text-foreground underline underline-offset-2 hover:text-primary transition-colors"
            >
              Reach out anyway
            </button>{" "}
            — I might know someone who can help.
          </p>
        </div>

      </div>
    </section>
  );
}
