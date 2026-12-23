"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import * as SiIcons from "react-icons/si";
import { cn } from "@/lib/utils";

interface TechStackCardProps {
  techStack: Array<{
    category: string;
    items: Array<{ title: string; icon: string }>;
  }>;
}

export function TechStackCard({ techStack }: TechStackCardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Frontend");
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = techStack.map((group) => group.category);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) setHasAnimated(true);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const filteredGroups =
    selectedCategory === "All"
      ? techStack
      : techStack.filter((g) => g.category === selectedCategory);

  return (
    <div ref={containerRef} className="space-y-5">
      {/* Category filter — >=44px tap targets, >=3:1 interactive border */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter stack by layer">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-[44px] px-3.5 py-2 rounded-lg border text-sm font-medium transition-colors",
                isSelected
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary/50 text-secondary-foreground border-input hover:bg-secondary/80 hover:text-foreground"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Items */}
      {filteredGroups.map((group, gIdx) => (
        <div key={group.category + gIdx}>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            {group.category}
          </h3>
          <div className="flex flex-row flex-wrap gap-2">
            {group.items.map((tech, idx) => {
              const IconComp = (SiIcons as any)[tech.icon];
              return (
                <motion.div
                  key={tech.title + idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: idx * 0.04 }}
                  className="flex flex-row items-center gap-2 px-3 py-1.5 rounded-lg border border-border/50 bg-secondary/40 text-sm text-secondary-foreground"
                >
                  {IconComp && (
                    <IconComp className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  )}
                  <span className="whitespace-nowrap">{tech.title}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
