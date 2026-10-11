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
  title: "Hello, I'm Dany Prastya",
  description: (
    <>
      2+ years building <strong>production web apps</strong> and{" "}
      <strong>AI-powered automation</strong> for real businesses.
      I handle the full stack, from database schema to deployment, so
      the product actually ships and keeps running.
    </>
  ),
  role: ["Full Stack Developer"],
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
      color: "hover:bg-gray-700 hover:text-white",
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
    { label: "Projects Shipped", value: 10, suffix: "+", color: "#10b981" },
    { label: "Years Building", value: 2, suffix: "+", color: "#3b82f6" },
    { label: "Technologies", value: 15, suffix: "+", color: "#f59e0b" },
    { label: "Avg. Response", value: 24, suffix: "h", color: "#8b5cf6" },
  ],
  highlights: [
    "Shipped production apps for real businesses",
    "Built IoT monitoring systems with real-time dashboards",
    "Integrated AI-powered automation workflows",
    "Serve clients across different timezones",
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
          <p className="body-base mt-2 max-w-lg">
            A bit about who I am and what I spend my time building.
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

          {/* Right: Tech Stack + Achievements */}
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

        {/* GitHub heatmap -- full width below both columns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10"
        >
          <GitHubHeatmap />
        </motion.div>

      </div>
    </section>
  );
}
