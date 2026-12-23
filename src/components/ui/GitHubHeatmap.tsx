"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { ExternalLink, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface ContributionData {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GitHubStats {
  totalContributions: number;
  longestStreak: number;
  currentStreak: number;
  totalRepositories: number;
}

interface TooltipProps {
  data: ContributionData;
  x: number;
  y: number;
  visible: boolean;
}

const ContributionTooltip: React.FC<TooltipProps> = ({ data, x, y, visible }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.12 }}
          className={cn(
            "fixed z-50 px-3 py-2 rounded-md",
            "bg-card border border-input text-sm",
            "pointer-events-none whitespace-nowrap"
          )}
          style={{ left: x, top: y - 56, transform: "translateX(-50%)" }}
        >
          <div className="text-foreground font-medium">
            {data.count === 0
              ? "No commits"
              : `${data.count} contribution${data.count === 1 ? "" : "s"}`}
          </div>
          <div className="text-muted-foreground text-xs">
            {formatDate(data.date)}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const getLevelColor = (level: number): string => {
  const colors = [
    "bg-secondary/60 border-border/40",
    "bg-primary/20 border-primary/25",
    "bg-primary/40 border-primary/45",
    "bg-primary/65 border-primary/70",
    "bg-primary border-primary",
  ];
  return colors[level] ?? colors[0];
};

const getWeekdayLabel = (index: number): string => {
  return ["", "Mon", "", "Wed", "", "Fri", ""][index] ?? "";
};

const getMonthName = (month: number): string => {
  return [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ][month] ?? "";
};

export function GitHubHeatmap({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shouldFetch, setShouldFetch] = useState(false);
  const [contributions, setContributions] = useState<ContributionData[]>([]);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hoveredCell, setHoveredCell] = useState<{
    data: ContributionData;
    x: number;
    y: number;
  } | null>(null);

  // Defer fetch until user scrolls within 350px of section so initial LCP is uncontested
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldFetch(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const loadGitHubActivity = useCallback(() => {
    setLoading(true);
    setError(false);
    fetch("/api/github")
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setContributions(data.contributions ?? []);
        setStats(data.stats ?? null);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (shouldFetch) loadGitHubActivity();
  }, [shouldFetch, loadGitHubActivity]);

  const groupedByWeek = [];
  for (let i = 0; i < contributions.length; i += 7) {
    groupedByWeek.push(contributions.slice(i, i + 7));
  }

  const handleCellHover = (data: ContributionData, e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    setHoveredCell({
      data,
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  return (
    <div ref={rootRef} className={cn("space-y-5", className)}>
      <div className="flex items-baseline justify-between flex-wrap gap-4">
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
          GitHub activity
        </h3>
        <span className="font-mono-meta text-xs text-muted-foreground">
          {stats
            ? `${stats.totalContributions} CONTRIBUTIONS (LAST 12 MONTHS)`
            : "LIVE COMMIT LOG"}
        </span>
      </div>

      {loading ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-lg border border-border/60 bg-card/40 p-6 space-y-4 min-h-[280px]"
        >
          <p className="text-sm text-muted-foreground">
            Loading GitHub contribution history...
          </p>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            aria-hidden="true"
          >
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-secondary/40 rounded-md" />
            ))}
          </div>
          <div className="h-36 bg-secondary/40 rounded-md" aria-hidden="true" />
        </div>
      ) : error || !stats ? (
        <div
          role="alert"
          className="rounded-lg p-6 border border-border/60 bg-card/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              Couldn&apos;t load live GitHub contribution data.
            </p>
            <p className="text-xs text-muted-foreground">
              The GitHub API timed out or hit a rate limit. Retry below or view
              repositories directly on GitHub.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={loadGitHubActivity}
              className="btn-secondary inline-flex items-center gap-1.5 text-sm py-2 px-4"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              Retry
            </button>
            <a
              href="https://github.com/danyprastya"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-foreground transition-colors"
            >
              Open GitHub
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : contributions.length === 0 ? (
        <div className="rounded-lg p-6 border border-border/60 bg-card/50 space-y-2">
          <p className="text-sm font-medium text-foreground">
            No public contribution entries returned for this period.
          </p>
          <a
            href="https://github.com/danyprastya"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm text-primary hover:text-foreground transition-colors"
          >
            View repositories on GitHub
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <>
          {/* Ruled 4-cell metrics strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-border/60">
            {[
              {
                label: "Contributions",
                value: stats.totalContributions,
                accent: false,
              },
              {
                label: "Current streak",
                value: `${stats.currentStreak}d`,
                accent: true,
              },
              {
                label: "Longest streak",
                value: `${stats.longestStreak}d`,
                accent: false,
              },
              {
                label: "Public repos",
                value: stats.totalRepositories,
                accent: true,
              },
            ].map((s) => (
              <div
                key={s.label}
                className="p-4 sm:p-5 border-r border-b border-border/60 bg-card/40"
              >
                <div
                  className={cn(
                    "font-display text-2xl font-semibold tabular-nums",
                    s.accent ? "text-primary" : "text-foreground"
                  )}
                >
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Heatmap calendar */}
          <div className="rounded-lg bg-card/40 p-5 sm:p-6 border border-border/60">
            <div
              className="overflow-x-auto pb-2"
              tabIndex={0}
              role="region"
              aria-label={`GitHub contribution calendar showing ${stats.totalContributions} contributions over the past year`}
            >
              <div className="min-w-[780px] space-y-3">
                <div className="flex gap-1 ml-8">
                  {Array.from({ length: 12 }, (_, i) => (
                    <div
                      key={i}
                      className="w-[60px] font-mono-meta text-[11px] text-muted-foreground text-center"
                    >
                      {getMonthName(i)}
                    </div>
                  ))}
                </div>

                <div className="flex gap-1">
                  <div className="flex flex-col gap-1 w-8">
                    {Array.from({ length: 7 }, (_, i) => (
                      <div
                        key={i}
                        className="h-3 flex items-center font-mono-meta text-[10px] text-muted-foreground"
                      >
                        {getWeekdayLabel(i)}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-1">
                    {groupedByWeek.map((week, wi) => (
                      <div key={wi} className="flex flex-col gap-1">
                        {week.map((day, di) => (
                          <div
                            key={`${wi}-${di}`}
                            className={cn(
                              "w-3 h-3 rounded-[2px] border transition-transform hover:scale-125",
                              getLevelColor(day.level)
                            )}
                            onMouseEnter={(e) => handleCellHover(day, e)}
                            onMouseLeave={() => setHoveredCell(null)}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/40">
                  <span className="font-mono-meta text-[11px] text-muted-foreground">
                    Less
                  </span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={cn(
                        "w-3 h-3 rounded-[2px] border",
                        getLevelColor(level)
                      )}
                    />
                  ))}
                  <span className="font-mono-meta text-[11px] text-muted-foreground">
                    More
                  </span>
                </div>
              </div>
            </div>

            {hoveredCell && (
              <ContributionTooltip
                data={hoveredCell.data}
                x={hoveredCell.x}
                y={hoveredCell.y}
                visible={true}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}
