"use client";

import { useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { CheckCircle2, XCircle, Send, User, AtSign } from "lucide-react";
import { cn } from "@/lib/utils";

type EmailStatus = "sending" | "success" | "error";

interface EmailSendingStatusProps {
  status: EmailStatus;
  onComplete?: () => void;
  senderName?: string;
  senderEmail?: string;
  recipientName?: string;
  recipientEmail?: string;
  subject?: string;
  errorMessage?: string;
}

export default function EmailSendingStatus({
  status,
  onComplete,
  senderName = "You",
  senderEmail = "email@example.com",
  recipientName = "Dany Prastya",
  recipientEmail = "danyprastyaalhakim@gmail.com",
  subject = "Project inquiry",
  errorMessage = "Could not send message. Please try again.",
}: EmailSendingStatusProps) {
  const messageId = useMemo(
    () =>
      `MSG-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
    []
  );

  const timestamp = useMemo(
    () =>
      new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [status]
  );

  useEffect(() => {
    if (status === "sending") return;
    const delay = status === "success" ? 4500 : 6000;
    const timer = setTimeout(() => {
      onComplete?.();
    }, delay);
    return () => clearTimeout(timer);
  }, [status, onComplete]);

  const statusTone =
    status === "success"
      ? "text-emerald-400"
      : status === "error"
      ? "text-red-400"
      : "text-primary";

  const senderInitial = (senderName.trim().charAt(0) || "Y").toUpperCase();
  const recipientInitial = (
    recipientName.trim().charAt(0) || "D"
  ).toUpperCase();

  return (
    <div
      className={cn(
        "w-full max-w-[23.5rem] mx-auto rounded-xl bg-card border border-border",
        "p-5 sm:p-6 shadow-2xl flex flex-col gap-5"
      )}
    >
      {/* Top status icon + heading */}
      <div className="flex flex-col items-center text-center gap-3 pt-1">
        <div className="relative w-14 h-14 flex items-center justify-center">
          {status === "sending" && (
            <>
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-2 border-primary/25 border-t-primary"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
              />
              <div className="w-12 h-12 rounded-full bg-secondary/60 flex items-center justify-center">
                <Send className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
            </>
          )}

          {status === "success" && (
            <motion.div
              key="icon-success"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-14 h-14 rounded-full bg-emerald-500/12 border border-emerald-500/40 flex items-center justify-center"
            >
              <CheckCircle2
                className="w-7 h-7 text-emerald-400"
                aria-hidden="true"
              />
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              key="icon-error"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-14 h-14 rounded-full bg-red-500/12 border border-red-400/40 flex items-center justify-center"
            >
              <XCircle className="w-7 h-7 text-red-400" aria-hidden="true" />
            </motion.div>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground tracking-tight">
            {status === "sending" && "Sending message..."}
            {status === "success" && "Message delivered"}
            {status === "error" && "Delivery failed"}
          </h3>

          <p className={cn("font-mono-meta text-xs", statusTone)}>
            {status === "sending" && "Connecting to mail server"}
            {status === "success" && `ID · ${messageId}`}
            {status === "error" && "Could not complete request"}
          </p>
        </div>
      </div>

      {/* Ruled From / To receipt block */}
      <div className="w-full rounded-lg border border-border/80 bg-secondary/35 divide-y divide-border/60 overflow-hidden">
        {/* From */}
        <div className="p-3.5 sm:p-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-md bg-secondary border border-border flex items-center justify-center text-sm font-semibold text-foreground flex-shrink-0"
          >
            {senderInitial}
          </span>
          <div className="min-w-0 flex-1">
            <span className="font-mono-meta text-[11px] text-muted-foreground flex items-center gap-1">
              <User className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
              <span>FROM</span>
            </span>
            <p className="text-sm font-medium text-foreground truncate mt-0.5">
              {senderName}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {senderEmail}
            </p>
          </div>
        </div>

        {/* To */}
        <div className="p-3.5 sm:p-4 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-md bg-secondary border border-border flex items-center justify-center text-sm font-semibold text-foreground flex-shrink-0"
          >
            {recipientInitial}
          </span>
          <div className="min-w-0 flex-1">
            <span className="font-mono-meta text-[11px] text-muted-foreground flex items-center gap-1">
              <AtSign className="w-3 h-3 flex-shrink-0" aria-hidden="true" />
              <span>TO</span>
            </span>
            <p className="text-sm font-medium text-foreground truncate mt-0.5">
              {recipientName}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {recipientEmail}
            </p>
          </div>
        </div>
      </div>

      {/* Footer note + Close action */}
      <div className="space-y-3">
        <p className="text-xs text-muted-foreground text-center leading-relaxed break-words">
          {status === "sending" && `Subject: ${subject}`}
          {status === "success" &&
            `Sent at ${timestamp}. I usually reply within 24 hours.`}
          {status === "error" && errorMessage}
        </p>

        {status !== "sending" && onComplete && (
          <button
            type="button"
            onClick={onComplete}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-md border border-input bg-secondary/45 hover:bg-secondary text-sm font-medium text-foreground transition-colors"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
}
