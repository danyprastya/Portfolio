"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Calendar, GitBranch, ExternalLink, RefreshCw } from "lucide-react";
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
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.12 }}
          className={cn(
            "fixed z-50 px-3 py-2 rounded-lg",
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
          <div className="text-muted-foreground text-xs">{formatDate(data.date)}</div>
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
  return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month] ?? "";
};

export function GitHubHeatmap({ className }: { className?: string }) {
  const [contributions, setContributions] = useState<ContributionData[]>([]);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hoveredCell, setHoveredCell] = useState<{
    data: ContributionData;
    x: number;
    y: number;
  } | null>(null);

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
    loadGitHubActivity();
  }, [loadGitHubActivity]);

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

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn("rounded-xl border border-border/50 bg-card p-6 space-y-4", className)}
      >
        <p className="text-sm text-muted-foreground">
          Loading recent GitHub contribution history...
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" aria-hidden="true">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-20 bg-secondary/40 rounded-lg" />
          ))}
        </div>
        <div className="h-36 bg-secondary/40 rounded-lg" aria-hidden="true" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div
        role="alert"
        className={cn(
          "rounded-xl p-6 border border-border/50 bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-4",
          className
        )}
      >
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">
            Couldn&apos;t load live GitHub contribution data.
          </p>
          <p className="text-xs text-muted-foreground">
            The GitHub API request timed out or hit a rate limit. You can retry or inspect commits directly on GitHub.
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
    );
  }

  if (contributions.length === 0) {
    return (
      <div className={cn("rounded-xl p-6 border border-border/50 bg-card space-y-2", className)}>
        <p className="text-sm font-medium text-foreground">
          No public contribution entries returned for this window.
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
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-primary" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-foreground">Commit activity</h3>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>{stats.totalContributions} contributions over the past year</span>
        </div>
      </div>

      {/* Stats — strict Stone + Sage palette (R-29) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Contributions (12m)", value: stats.totalContributions, accent: false },
          { label: "Current streak", value: `${stats.currentStreak}d`, accent: true },
          { label: "Longest streak", value: `${stats.longestStreak}d`, accent: false },
          { label: "Public repositories", value: stats.totalRepositories, accent: true },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-card p-4 border border-border/50">
            <div
              className={cn(
                "text-2xl font-bold tabular-nums",
                s.accent ? "text-primary" : "text-foreground"
              )}
            >
              {s.value}
            </div>
            <div className="text-sm text-muted-foreground mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Heatmap — keyboard-scrollable region */}
      <div className="rounded-xl bg-card p-5 sm:p-6 border border-border/50">
        <div
          className="overflow-x-auto pb-2"
          tabIndex={0}
          role="region"
          aria-label={`GitHub contribution calendar showing ${stats.totalContributions} contributions in the last year`}
        >
          <div className="min-w-[780px] space-y-3">
            {/* Month labels */}
            <div className="flex gap-1 ml-8">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="w-[60px] text-xs text-muted-foreground text-center">
                  {getMonthName(i)}
                </div>
              ))}
            </div>

            <div className="flex gap-1">
              {/* Weekday labels */}
              <div className="flex flex-col gap-1 w-8">
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} className="h-3 flex items-center text-xs text-muted-foreground">
                    {getWeekdayLabel(i)}
                  </div>
                ))}
              </div>

              {/* Grid */}
              <div className="flex gap-1">
                {groupedByWeek.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1">
                    {week.map((day, di) => (
                      <div
                        key={`${wi}-${di}`}
                        className={cn(
                          "w-3 h-3 rounded-sm border transition-transform hover:scale-125",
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

            {/* Legend */}
            <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/30">
              <span className="text-xs text-muted-foreground">Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <div key={level} className={cn("w-3 h-3 rounded-sm border", getLevelColor(level))} />
              ))}
              <span className="text-xs text-muted-foreground">More</span>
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
    </div>
  );
}
