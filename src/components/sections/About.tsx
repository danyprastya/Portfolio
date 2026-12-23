"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import skillData from "@/data/skills.json";
import socialJson from "@/data/social.json";
import { TechStackCard } from "@/components/about/TechStackCard";
import EmailDialog from "@/components/ui/email-button";

const techStackData = Object.entries(skillData.techStack).map(
  ([category, items]) => ({
    category,
    items: (items as Array<{ name: string; icon: string }>).map((item) => ({
      title: item.name,
      icon: item.icon,
    })),
  })
);

export default function About() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi Dany, I saw your portfolio and wanted to chat about a project."
    );
    window.open(
      `https://wa.me/${socialJson.contact.whatsapp.number.replace(/^0/, "62")}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-padding border-b border-border/60 scroll-mt-16"
    >
      <div className="container-custom space-y-12 sm:space-y-16">
        {/* Top Editorial Spread — 100% photo-free */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-start">
          {/* Left 7 cols: Lead statement + narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="font-mono-meta text-xs text-primary block">
              04 / ABOUT
            </span>
            <h2
              id="about-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground tracking-tight leading-[1.2] max-w-[34ch]"
            >
              I like taking messy operational workflows and turning them into
              calm, reliable web software.
            </h2>

            <div className="space-y-4 text-base text-muted-foreground leading-relaxed max-w-[64ch]">
              <p>
                Over the past two years, I&apos;ve built and launched web
                applications for companies in tourism, heavy-equipment rental,
                structural consulting, and local retail while completing my
                Informatics degree at ITENAS Bandung.
              </p>
              <p>
                Most projects reach my desk when spreadsheets and manual chat
                logs stop scaling: tracking rented gear on site, checking
                visitors in quickly, parsing receipts automatically, or reading
                live water-quality sensors over MQTT. I keep codebases typed,
                straightforward, and easy to hand over or extend months down the
                road.
              </p>
            </div>
          </motion.div>

          {/* Right 5 cols: Structured Metadata Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.45 }}
            className="lg:col-span-5 border border-border/70 rounded-lg bg-card/50 divide-y divide-border/60"
          >
            <div className="px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-4">
              <span className="font-mono-meta text-xs text-muted-foreground flex-shrink-0">
                STATUS
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground text-right">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0"
                  aria-hidden="true"
                />
                Available for work
              </span>
            </div>

            <div className="px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-4">
              <span className="font-mono-meta text-xs text-muted-foreground flex-shrink-0">
                BASE
              </span>
              <span className="text-sm text-foreground text-right">
                Bandung, Indonesia (UTC+7)
              </span>
            </div>

            <div className="px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-4">
              <span className="font-mono-meta text-xs text-muted-foreground flex-shrink-0">
                ROLE
              </span>
              <span className="text-sm text-foreground text-right">
                Freelance Web Developer · 2025 – Now
              </span>
            </div>

            <div className="px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-4">
              <span className="font-mono-meta text-xs text-muted-foreground flex-shrink-0">
                EDUCATION
              </span>
              <span className="text-sm text-foreground text-right">
                Informatics · ITENAS Bandung
              </span>
            </div>

            {/* Direct links & quick actions */}
            <div className="px-4 sm:px-5 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  aria-label="Chat on WhatsApp"
                  className="w-12 h-12 rounded-xl bg-secondary/60 text-foreground hover:bg-emerald-700 hover:text-white border border-input flex items-center justify-center transition-colors"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </button>
                <EmailDialog email={socialJson.personal.email} />
              </div>

              <div className="flex items-center gap-4 text-sm font-medium">
                <a
                  href={socialJson.social.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={socialJson.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Middle: Consolidated Architectural Toolkit Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <TechStackCard techStack={techStackData} />
        </motion.div>
      </div>
    </section>
  );
}
