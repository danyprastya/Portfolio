"use client";

import { motion } from "motion/react";
import skillData from "@/data/skills.json";
import { GitHubHeatmap } from "../ui/GitHubHeatmap";
import { ProfileCard } from "@/components/about/ProfileCard";
import { TechStackCard } from "@/components/about/TechStackCard";
import { SocialCard } from "@/components/about/SocialCard";
import { AchievementsCard } from "@/components/about/AchievementsCard";
import { Github, Linkedin } from "lucide-react";

const profileData = {
  imageUrl: "/profile_pic.png",
  title: "Dany Prastya",
  description: (
    <>
      I&apos;ve spent the past two years building production software for
      companies in tourism, construction, and retail, alongside my Informatics
      Engineering studies at ITENAS Bandung. Most of my work starts with a messy
      operational bottleneck: equipment rentals tracked on spreadsheets, manual
      customer check-ins, or scattered sensor readings. I prefer writing
      straightforward, typed code over clever abstractions so the system stays
      easy to maintain months later.
    </>
  ),
  role: ["Software Engineer"],
};

const socialData = {
  contacts: {
    whatsapp: "+6285258421749",
    email: "danyprastyaalhakim@gmail.com",
  },
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/danyprastya",
      icon: Github,
      color: "hover:bg-secondary hover:text-foreground",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/danyprastya/",
      icon: Linkedin,
      color: "hover:bg-blue-600 hover:text-white",
    },
  ],
  availability: {
    status: "available" as const,
    location: "Indonesia",
    timezone: "UTC+7",
  },
};

const achievementsData = {
  stats: [
    { label: "Production Systems", value: 10, suffix: "+" },
    { label: "Years in Engineering", value: 2, suffix: "+" },
    { label: "Stack & Tooling", value: 15, suffix: "+" },
    { label: "Response Window", value: 24, suffix: "h" },
  ],
  highlights: [
    "Full-stack web apps and internal dashboards running in production",
    "ESP32 firmware and MQTT dashboards for live environmental telemetry",
    "OCR, LLM extraction, and webhook pipelines replacing manual data entry",
    "Async engineering collaboration with teams across timezones",
  ],
};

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
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="heading-lg text-foreground">About</h2>
          <p className="body-base mt-2 max-w-xl">
            Where I work, what I use day to day, and the kinds of engineering
            problems I usually take on.
          </p>
        </motion.div>

        {/* Two-column on tablet+, stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16">
          {/* Left: Profile + Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 md:space-y-8"
          >
            <ProfileCard profile={profileData} />
            <SocialCard social={socialData} />
          </motion.div>

          {/* Right: Tech Stack + Engineering Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6 md:space-y-8"
          >
            <TechStackCard techStack={techStackData} />
            <AchievementsCard achievements={achievementsData} />
          </motion.div>
        </div>

        {/* GitHub heatmap — full width below both columns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          <GitHubHeatmap />
        </motion.div>
      </div>
    </section>
  );
}
