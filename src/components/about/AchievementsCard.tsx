"use client";

import { motion } from "motion/react";

interface AchievementsCardProps {
  achievements: {
    stats: Array<{
      label: string;
      value: number;
      suffix?: string;
    }>;
    highlights: string[];
  };
}

export function AchievementsCard({ achievements }: AchievementsCardProps) {
  return (
    <div className="rounded-xl border border-border/50 bg-card p-5 sm:p-6 space-y-4">
      <h3 className="text-sm font-semibold text-foreground">
        What I focus on
      </h3>
      <ul className="space-y-2.5">
        {achievements.highlights.map((item, index) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.35 }}
            className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
          >
            <span
              className="mt-2 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
