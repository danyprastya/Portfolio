"use client";

import type { ComponentType } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFlutter,
  SiAndroidstudio,
  SiNodedotjs,
  SiFirebase,
  SiPostgresql,
  SiGooglecloud,
  SiCloudflare,
  SiGit,
  SiPython,
  SiArduino,
  SiCplusplus,
} from "react-icons/si";

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFlutter,
  SiAndroidstudio,
  SiNodedotjs,
  SiFirebase,
  SiPostgresql,
  SiGooglecloud,
  SiCloudflare,
  SiGit,
  SiPython,
  SiArduino,
  SiCplusplus,
};

interface TechStackCardProps {
  techStack: Array<{
    category: string;
    items: Array<{ title: string; icon: string }>;
  }>;
}

export function TechStackCard({ techStack }: TechStackCardProps) {
  // Consolidate tiny 1-item categories into clean, scannable 4-column editorial groups
  const findItems = (...cats: string[]) =>
    techStack
      .filter((g) => cats.includes(g.category))
      .flatMap((g) => g.items);

  const groupedToolkit = [
    {
      index: "01",
      label: "Frontend & UI",
      items: findItems("Frontend"),
    },
    {
      index: "02",
      label: "Backend & Data",
      items: findItems("Backend", "Database"),
    },
    {
      index: "03",
      label: "Cloud & Workflow",
      items: findItems("Cloud & DevOps"),
    },
    {
      index: "04",
      label: "Mobile, Python & IoT",
      items: findItems("Mobile", "Data Science", "IoT & Hardware"),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="space-y-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
          Toolkit &amp; stack
        </h3>
        <span className="font-mono-meta text-xs text-muted-foreground">
          DAILY DRIVERS
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border/60">
        {groupedToolkit.map((group) => (
          <div
            key={group.label}
            className="p-5 sm:p-6 border-r border-b border-border/60 bg-card/40 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-foreground">
                {group.label}
              </span>
              <span className="font-mono-meta text-xs text-muted-foreground">
                {group.index}
              </span>
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.items.map((tech) => {
                const IconComp = ICON_MAP[tech.icon];
                return (
                  <li
                    key={tech.title}
                    className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded bg-secondary/55 border border-border/60 text-xs text-secondary-foreground"
                  >
                    {IconComp && (
                      <IconComp
                        className="w-3.5 h-3.5 flex-shrink-0 text-foreground/85"
                        aria-hidden="true"
                      />
                    )}
                    <span>{tech.title}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
