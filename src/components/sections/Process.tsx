"use client";

import { motion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Discovery & Scope",
    duration: "Day 1 to 2",
    description:
      "We walk through the problem you want to solve, who will use the site or app, and what already exists. From there I send a plain-language scope with deliverables, timeline, and price.",
  },
  {
    number: "02",
    title: "Design & Build",
    duration: "Weekly updates",
    description:
      "I build in working slices starting with core flows, database schema, and mobile layout. You get a preview link regularly so you can click through real pages and give feedback early.",
  },
  {
    number: "03",
    title: "Test & Launch",
    duration: "Final check",
    description:
      "Before going live, I check responsive breakpoints, forms, SEO metadata, and page speed. Then I deploy to your domain or Vercel and make sure analytics and error handling are in place.",
  },
  {
    number: "04",
    title: "Handover & Support",
    duration: "Post-launch",
    description:
      "You get full access to the repository, environment setup notes, and a short walkthrough for editing content. If you need tweaks or new features later, I stay available.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-padding border-b border-border/60 scroll-mt-16"
    >
      <div className="container-custom space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono-meta text-xs text-primary block">
              03 / HOW I WORK
            </span>
            <h2 id="process-heading" className="heading-lg text-foreground">
              From first message to live site
            </h2>
          </div>
          <p className="body-base max-w-md">
            No mystery sprints or long agency meetings. Just a clear path from
            scope to deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border/60">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="p-6 sm:p-7 border-r border-b border-border/60 bg-card/35 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-meta text-xs text-primary">
                    {step.number}
                  </span>
                  <span className="font-mono-meta text-[11px] text-muted-foreground">
                    {step.duration}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground tracking-tight">
                  {step.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
