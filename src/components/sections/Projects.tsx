"use client";

import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import {
  ArrowUpRight,
  Github,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import projectsData from "@/data/projects.json";

interface Project {
  id: string;
  name: string;
  category: string;
  year?: string;
  summary?: string;
  image: string;
  width?: number;
  height?: number;
  description: string;
  githubUrl: string;
  websiteUrl: string;
  technologies?: string[];
  showVisitLink?: boolean;
}

const formatIndex = (n: number) => String(n + 1).padStart(2, "0");

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const filteredProjects = useMemo(() => {
    const all = projectsData.projects as Project[];
    return selectedCategory === "All"
      ? all
      : all.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const activeProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const stepProject = (dir: -1 | 1) => {
    if (filteredProjects.length === 0) return;
    setActiveIndex((prev) =>
      (prev + dir + filteredProjects.length) % filteredProjects.length
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="work-heading"
      className="section-padding border-b border-border/60 scroll-mt-16"
    >
      <div className="container-custom">
        {/* Section header + category filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border/60">
          <div className="space-y-3">
            <span className="font-mono-meta text-xs text-primary block">
              01 / SELECTED WORK
            </span>
            <h2 id="work-heading" className="heading-lg text-foreground">
              Shipped projects &amp; case studies
            </h2>
            <p className="body-base max-w-xl">
              Real client platforms, internal dashboards, and personal tools
              built over the past two years.
            </p>
          </div>

          {/* Category filter tabs */}
          <div
            className="flex items-center gap-2 flex-wrap"
            role="group"
            aria-label="Filter projects by category"
          >
            {projectsData.categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count =
                cat === "All"
                  ? projectsData.projects.length
                  : projectsData.projects.filter((p) => p.category === cat)
                      .length;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "min-h-[44px] px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-secondary-foreground border-input hover:text-foreground hover:bg-secondary/60"
                  )}
                >
                  <span>{cat}</span>
                  <span
                    className={cn(
                      "font-mono-meta text-xs ml-1.5",
                      isSelected
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    )}
                  >
                    ({String(count).padStart(2, "0")})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              No projects listed under &quot;{selectedCategory}&quot; right now.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="btn-secondary text-sm"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <>
            {/* DESKTOP (lg+): Interactive Split-Stage Index + Sticky Studio Showcase */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-14 pt-10 items-start">
              {/* Left 5 cols: Numbered interactive project ledger */}
              <div
                className="lg:col-span-5 divide-y divide-border/50 border-b border-border/50"
                role="listbox"
                aria-label="Select a project to preview"
              >
                {filteredProjects.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        "w-full text-left py-5 px-4 transition-colors duration-150 flex items-start gap-4 group",
                        isActive
                          ? "bg-secondary/55"
                          : "hover:bg-secondary/30"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono-meta text-xs pt-1.5 tabular-nums transition-colors",
                          isActive ? "text-primary" : "text-muted-foreground"
                        )}
                      >
                        {formatIndex(idx)}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={cn(
                              "font-display text-lg xl:text-xl font-medium tracking-tight truncate transition-colors",
                              isActive
                                ? "text-foreground"
                                : "text-secondary-foreground group-hover:text-foreground"
                            )}
                          >
                            {project.name}
                          </span>
                          <span className="font-mono-meta text-[11px] text-muted-foreground flex-shrink-0">
                            {project.year ?? "2025"}
                          </span>
                        </div>
                        <p className="text-xs xl:text-sm text-muted-foreground mt-1 line-clamp-1">
                          {project.summary ?? project.category}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right 7 cols: Sticky Studio Preview Stage + Case Study Details */}
              {activeProject && (
                <div className="lg:col-span-7 sticky top-24 space-y-6">
                  {/* Stage control bar */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-meta text-xs text-primary">
                        {formatIndex(activeIndex)} /{" "}
                        {formatIndex(filteredProjects.length - 1)}
                      </span>
                      <span className="text-border" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">
                        {activeProject.category}
                      </span>
                    </div>

                    {filteredProjects.length > 1 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => stepProject(-1)}
                          aria-label="Previous project"
                          className="w-11 h-11 rounded-md border border-input bg-card flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepProject(1)}
                          aria-label="Next project"
                          className="w-11 h-11 rounded-md border border-input bg-card flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Framed Studio Viewport — native aspect preservation, zero pixel stretching */}
                  <div className="relative aspect-[16/10] w-full rounded-lg border border-border/80 studio-frame p-4 xl:p-6 flex items-center justify-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProject.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full h-full flex items-center justify-center"
                      >
                        <Image
                          src={activeProject.image}
                          alt={`Preview of ${activeProject.name}`}
                          width={activeProject.width ?? 1600}
                          height={activeProject.height ?? 1000}
                          quality={92}
                          priority={activeIndex === 0}
                          sizes="(max-width: 1280px) 55vw, 720px"
                          className="max-h-full max-w-full w-auto h-auto object-contain rounded-md ring-1 ring-white/10"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Case-study narrative + stack + actions */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeProject.id}-details`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-5 pt-1"
                    >
                      <div className="space-y-2.5">
                        <h3 className="font-display text-2xl xl:text-3xl font-semibold text-foreground tracking-tight">
                          {activeProject.name}
                        </h3>
                        <p className="text-muted-foreground text-base leading-relaxed max-w-[65ch]">
                          {activeProject.description}
                        </p>
                      </div>

                      {activeProject.technologies && (
                        <div className="flex flex-wrap gap-2">
                          {activeProject.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-meta px-2.5 py-1 text-xs rounded bg-secondary/60 text-secondary-foreground border border-border/60"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {activeProject.showVisitLink !== false && (
                          <a
                            href={activeProject.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit live website for ${activeProject.name}`}
                            className="btn-primary inline-flex items-center gap-2 text-sm py-2.5 px-5"
                          >
                            <span>Visit live site</span>
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View source code for ${activeProject.name} on GitHub`}
                          className="btn-secondary inline-flex items-center gap-2 text-sm py-2.5 px-5"
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                          <span>Source code</span>
                        </a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* MOBILE & TABLET (< lg): Dedicated 1-col -> 2-col Editorial Case-Study Feed */}
            <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-8">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between border border-border/70 rounded-lg bg-card/50 overflow-hidden"
                >
                  <div>
                    {/* Index header bar */}
                    <div className="flex items-center justify-between px-5 py-3 border-b border-border/50">
                      <span className="font-mono-meta text-xs text-primary">
                        {formatIndex(idx)}
                      </span>
                      <span className="font-mono-meta text-xs text-muted-foreground">
                        {project.category} · {project.year ?? "2025"}
                      </span>
                    </div>

                    {/* Crisp framed studio image */}
                    <div className="aspect-[16/10] w-full studio-frame p-3 sm:p-4 flex items-center justify-center border-b border-border/50">
                      <Image
                        src={project.image}
                        alt={`Preview of ${project.name}`}
                        width={project.width ?? 1600}
                        height={project.height ?? 1000}
                        quality={90}
                        priority={idx === 0}
                        sizes="(max-width: 768px) 92vw, 45vw"
                        className="max-h-full max-w-full w-auto h-auto object-contain rounded ring-1 ring-white/10"
                      />
                    </div>

                    {/* Text */}
                    <div className="p-5 space-y-3">
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {project.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies?.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-meta px-2 py-0.5 text-[11px] rounded bg-secondary/60 text-secondary-foreground border border-border/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action footer */}
                  <div className="px-5 py-3.5 border-t border-border/50 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {project.showVisitLink !== false && (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit live website for ${project.name}`}
                        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-foreground transition-colors"
                      >
                        <span>Live site</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View source code for ${project.name}`}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>Source</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;
