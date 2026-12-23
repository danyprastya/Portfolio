"use client";

import { motion } from "motion/react";

const timeline = [
  {
    period: "2025 to Present",
    role: "Freelance Web Developer",
    organization: "Independent · Bandung",
    type: "Work",
    description:
      "Design and build web applications, client portals, and workflow automations for businesses across tourism, construction rental, consulting, and local services.",
    highlights: [
      "Shipped live sites including Gamplong Studio, PT. Nadhif Putra Sejahtera, Rumah Struktur, and Traverent Bandung",
      "Built Next.js, TypeScript, PostgreSQL, and Sanity CMS platforms with WhatsApp and Stripe booking flows",
    ],
  },
  {
    period: "2026",
    role: "Hackathon Builder",
    organization: "MyAI Future Hackathon & LabLab.ai",
    type: "Projects",
    description:
      "Built real-time web tools with structured LLM pipelines, OCR extraction, and multi-source live data verification under tight hackathon deadlines.",
    highlights: [
      "SkamGuard: four-step Firebase Genkit and Gemini 2.0 Flash scam checker for WhatsApp and SMS messages",
      "Verity (Phantom): parallel Bright Data job verification agent streaming scored results over SSE",
    ],
  },
  {
    period: "2022 to Present",
    role: "B.Sc. in Informatics",
    organization: "ITENAS Bandung",
    type: "Education",
    description:
      "Studying web development, databases, software design, and computer networks alongside client work.",
    highlights: [
      "Focus on practical full-stack architecture, data modeling, and connected web dashboards",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-padding border-b border-border/60 scroll-mt-16"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 cols: Sticky intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <span className="font-mono-meta text-xs text-primary block">
              05 / EXPERIENCE
            </span>
            <h2 id="experience-heading" className="heading-lg text-foreground">
              Background &amp; timeline
            </h2>
            <p className="body-base">
              A short snapshot of the work, hackathons, and studies that shaped
              how I build.
            </p>
          </div>

          {/* Right 8 cols: Ruled timeline */}
          <div className="lg:col-span-8 divide-y divide-border/60 border-t border-b border-border/60">
            {timeline.map((item, index) => (
              <motion.article
                key={`${item.role}-${item.period}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start"
              >
                <div className="sm:col-span-3 space-y-1.5">
                  <p className="font-mono-meta text-xs text-primary">
                    {item.period}
                  </p>
                  <p className="font-mono-meta text-[11px] text-muted-foreground">
                    {item.type.toUpperCase()}
                  </p>
                </div>

                <div className="sm:col-span-9 space-y-3">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                      {item.role}
                    </h3>
                    <p className="text-sm text-secondary-foreground mt-0.5">
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-[62ch]">
                    {item.description}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
