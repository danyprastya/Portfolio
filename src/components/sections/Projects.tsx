"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Code, Cpu, Globe, ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import projectsData from "@/data/projects.json";

interface Project {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  githubUrl: string;
  websiteUrl: string;
  technologies?: string[];
  showVisitLink?: boolean;
}

const categoryIcons = {
  All: Globe,
  Website: Code,
  IoT: Cpu,
};

// ─── Featured card — first project, full-width horizontal layout ───────────────
const FeaturedCard = ({ project }: { project: Project }) => (
  <div className="w-full rounded-xl overflow-hidden border border-border/40 bg-card group">
    <div className="grid md:grid-cols-2">
      {/* Image */}
      <div className="relative aspect-video md:aspect-auto min-h-[220px] overflow-hidden bg-secondary/30">
        <Image
          src={project.image}
          alt={project.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium rounded-md bg-background/85 text-foreground border border-border/40">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-between gap-6">
        <div className="space-y-3">
          <h3 className="text-xl md:text-2xl font-semibold text-foreground leading-snug">
            {project.name}
          </h3>
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.technologies?.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 text-xs rounded-md bg-secondary/60 text-secondary-foreground border border-border/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-5 pt-4 border-t border-border/20">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="w-4 h-4" />
            Source
          </a>
          {project.showVisitLink !== false && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/70 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Visit site
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

// ─── Regular card — 2-col grid ────────────────────────────────────────────────
const ProjectCard = ({ project }: { project: Project }) => (
  <div className="rounded-xl overflow-hidden border border-border/40 bg-card group flex flex-col h-full">
    {/* Image */}
    <div className="relative aspect-video overflow-hidden bg-secondary/30 flex-shrink-0">
      <Image
        src={project.image}
        alt={project.name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
      />
      <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-medium rounded-md bg-background/85 text-foreground border border-border/40">
        {project.category}
      </span>
    </div>

    {/* Content */}
    <div className="p-5 sm:p-6 flex flex-col flex-1 gap-3">
      <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
        {project.name}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {project.technologies?.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 text-xs rounded-md bg-secondary/60 text-secondary-foreground border border-border/30"
          >
            {tech}
          </span>
        ))}
        {(project.technologies?.length ?? 0) > 4 && (
          <span className="px-2 py-0.5 text-xs text-muted-foreground">
            +{(project.technologies?.length ?? 0) - 4}
          </span>
        )}
      </div>

      <div className="flex items-center gap-4 pt-3 border-t border-border/20 mt-auto">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          Source
        </a>
        {project.showVisitLink !== false && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/70 transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            Visit
          </a>
        )}
      </div>
    </div>
  </div>
);

// ─── Section ──────────────────────────────────────────────────────────────────
const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects = useMemo(() => {
    const all = projectsData.projects as Project[];
    return selectedCategory === "All"
      ? all
      : all.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const featured = filteredProjects[0];
  const rest = filteredProjects.slice(1);

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="heading-lg text-foreground">Work</h2>
          <p className="body-base mt-2 max-w-lg">
            Things I have shipped. All production, all real clients.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex items-center gap-2 mb-8 flex-wrap"
        >
          {projectsData.categories.map((cat) => {
            const Icon = categoryIcons[cat as keyof typeof categoryIcons];
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary/80 border border-border/40"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat}
              </button>
            );
          })}
          <span className="text-xs text-muted-foreground ml-2">
            {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}
          </span>
        </motion.div>

        {/* Project layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {filteredProjects.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground text-sm">
                  No projects in this category yet.
                </p>
              </div>
            ) : (
              <>
                {/* Featured — always first, full width */}
                {featured && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <FeaturedCard project={featured} />
                  </motion.div>
                )}

                {/* Grid — remaining projects, 2-col */}
                {rest.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {rest.map((project, index) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="h-full"
                      >
                        <ProjectCard project={project} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Projects;
