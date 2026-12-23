/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent } from "./card";
import { Mail, CheckCircle, XCircle, Send, User, AtSign } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";
import { useState, useEffect } from "react";

// cn utility function
function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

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

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        delay: i * 0.2,
        type: "spring",
        duration: 1.5,
        bounce: 0.2,
        ease: [0.22, 1, 0.36, 1] as const,
      },
      opacity: { delay: i * 0.2, duration: 0.3 },
    },
  }),
};

export function Checkmark({
  size = 100,
  strokeWidth = 2,
  color = "currentColor",
  className = "",
}: {
  size?: number;
  strokeWidth?: number;
  color?: string;
  className?: string;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      initial="hidden"
      animate="visible"
      className={className}
    >
      <title>Animated Checkmark</title>
      <motion.circle
        cx="50"
        cy="50"
        r="42"
        stroke={color}
        variants={draw as any}
        custom={0}
        style={{
          strokeWidth,
          strokeLinecap: "round",
          fill: "transparent",
          filter: "drop-shadow(0 0 2px rgba(16, 185, 129, 0.2))",
        }}
      />
      <motion.path
        d="M32 50L45 63L68 35"
        stroke={color}
        variants={draw as any}
        custom={1}
        style={{
          strokeWidth: strokeWidth + 0.5,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          fill: "transparent",
          filter: "drop-shadow(0 0 1px rgba(16, 185, 129, 0.3))",
        }}
      />
    </motion.svg>
  );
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
  const [displayMessage, setDisplayMessage] = useState("");
  const timestamp = new Date().toLocaleString();
  const messageId = `MSG-${Math.random()
    .toString(36)
    .substr(2, 9)
    .toUpperCase()}`;

  useEffect(() => {
    let timer: NodeJS.Timeout;

    switch (status) {
      case "sending":
        setDisplayMessage("Composing and sending your message...");
        break;
      case "success":
        setDisplayMessage(`Email delivered successfully to ${recipientName}`);
        timer = setTimeout(() => {
          onComplete?.();
        }, 3000);
        break;
      case "error":
        setDisplayMessage(errorMessage);
        timer = setTimeout(() => {
          onComplete?.();
        }, 5000);
        break;
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [status, recipientName, errorMessage, onComplete]);

  const getStatusColor = () => {
    switch (status) {
      case "sending":
        return "text-primary";
      case "success":
        return "text-emerald-500";
      case "error":
        return "text-red-500";
      default:
        return "text-muted-foreground";
    }
  };

  const getBackgroundColor = () => {
    switch (status) {
      case "sending":
        return "hover:border-primary/20";
      case "success":
        return "hover:border-emerald-500/20";
      case "error":
        return "hover:border-red-500/20";
      default:
        return "hover:border-border/40";
    }
  };

  const getGlowColor = () => {
    switch (status) {
      case "sending":
        return "bg-primary/8";
      case "success":
        return "bg-emerald-500/8";
      case "error":
        return "bg-red-500/8";
      default:
        return "bg-secondary/20";
    }
  };

  const getSpinnerColor = () => {
    switch (status) {
      case "sending":
        return "hsl(145 18% 55%)"; /* sage */
      case "success":
        return "rgb(16 185 129)";
      case "error":
        return "rgb(239 68 68)";
      default:
        return "hsl(90 6% 50%)";
    }
  };

  return (
    <TooltipProvider>
      <Card
        className={cn(
          "w-full max-w-sm mx-auto p-6 min-h-[420px] flex flex-col bg-card border border-border/60 transition-all duration-500",
          getBackgroundColor()
        )}
      >
        <CardContent className="flex-1 flex flex-col justify-center space-y-4">
          <div className="h-[80px] flex items-center justify-center">
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
            >
              <div className="relative w-[100px] h-[100px] flex items-center justify-center">
                <motion.div
                  className={cn(
                    "absolute inset-0 blur-2xl rounded-full",
                    getGlowColor()
                  )}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0, 1, 0.8],
                  }}
                  transition={{
                    duration: 1.5,
                    times: [0, 0.5, 1],
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                />
                <AnimatePresence mode="wait">
                  {status === "sending" ? (
                    <motion.div
                      key="sending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{
                        opacity: 0,
                        rotate: 360,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: "easeInOut",
                      }}
                      className="w-[100px] h-[100px] flex items-center justify-center"
                    >
                      <div className="relative z-10">
                        <motion.div
                          className="absolute inset-0 rounded-full border-2 border-transparent"
                          style={{
                            borderLeftColor: getSpinnerColor(),
                            borderTopColor: `${getSpinnerColor()} / 0.2`,
                            filter: "blur(0.5px)",
                          }}
                          animate={{
                            rotate: 360,
                            scale: [1, 1.02, 1],
                          }}
                          transition={{
                            rotate: {
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear",
                            },
                            scale: {
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            },
                          }}
                        />
                        <div
                          className={cn(
                            "relative z-10 bg-card rounded-full p-5"
                          )}
                        >
                          <Send className={cn("h-10 w-10", getStatusColor())} />
                        </div>
                      </div>
                    </motion.div>
                  ) : status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{
                        opacity: 0,
                        rotate: -180,
                      }}
                      animate={{
                        opacity: 1,
                        rotate: 0,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: "easeInOut",
                      }}
                      className="w-[100px] h-[100px] flex items-center justify-center"
                    >
                      <div className="relative z-10 bg-card rounded-full p-5 border border-emerald-500">
                        <CheckCircle
                          className="h-10 w-10 text-emerald-500"
                          strokeWidth={3.5}
                        />
                      </div>
                    </motion.div>
                  ) : status === "error" ? (
                    <motion.div
                      key="error"
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: "easeInOut",
                      }}
                      className="w-[100px] h-[100px] flex items-center justify-center"
                    >
                      <div className="relative z-10 bg-card rounded-full p-5 border border-red-500">
                        <XCircle
                          className="h-10 w-10 text-red-500"
                          strokeWidth={3.5}
                        />
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          <div className="h-[280px] flex flex-col">
            <motion.div
              className="space-y-2 text-center w-full mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.h2
                  key={`${status}-title`}
                  className="text-lg tracking-tight font-semibold text-foreground"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                >
                  {status === "sending" && "Sending message"}
                  {status === "success" && "Message delivered"}
                  {status === "error" && "Delivery failed"}
                </motion.h2>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${status}-id`}
                  className={cn("text-xs font-medium", getStatusColor())}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                >
                  {status === "sending" && "Processing your email..."}
                  {status === "success" && `Message ID: ${messageId}`}
                  {status === "error" && "Please try again"}
                </motion.div>
              </AnimatePresence>

              {/* From/To Section with smooth animation */}
              <div className="flex items-center gap-4 mt-4">
                <motion.div
                  className="flex-1 relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                >
                  <motion.div
                    className="flex flex-col items-start relative"
                    initial={{ gap: "12px" }}
                    animate={{
                      gap: status === "success" ? "0px" : "12px",
                    }}
                    transition={{
                      duration: 0.6,
                      ease: [0.32, 0.72, 0, 1] as const,
                    }}
                  >
                    {/* From Section */}
                    <motion.div
                      className={cn(
                        "w-full bg-secondary/40 rounded-xl p-2.5 border border-border/50 transition-all duration-300",
                        status === "success"
                          ? "rounded-b-none border-b-0"
                          : "hover:border-emerald-500/30"
                      )}
                      animate={{
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: [0.32, 0.72, 0, 1] as const,
                      }}
                    >
                      <div className="space-y-1 w-full">
                        <motion.span
                          className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1] as const,
                          }}
                        >
                          <User className="w-3 h-3" />
                          From
                        </motion.span>
                        <div className="flex flex-col gap-1.5">
                          <motion.div
                            className="flex items-center gap-2.5 group"
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1] as const,
                            }}
                          >
                            <motion.span
                              className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-secondary border border-border text-sm font-medium text-foreground transition-colors duration-300"
                              whileHover={{
                                scale: 1.05,
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 10,
                              }}
                            >
                              {senderName.charAt(0).toUpperCase()}
                            </motion.span>
                            <div className="flex flex-col items-start">
                              <motion.span
                                className="font-medium text-foreground tracking-tight"
                                initial={{
                                  opacity: status === "success" ? 1 : 0.7,
                                }}
                                animate={{
                                  opacity: status === "success" ? 1 : 0.7,
                                }}
                                transition={{
                                  duration: 0.3,
                                  ease: [0.22, 1, 0.36, 1] as const,
                                }}
                              >
                                {senderName}
                              </motion.span>
                              <motion.span
                                className="text-xs text-muted-foreground"
                                initial={{ opacity: 1 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                  duration: 0.3,
                                  ease: [0.22, 1, 0.36, 1] as const,
                                }}
                              >
                                {senderEmail}
                              </motion.span>
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>

                    {/* To Section */}
                    <motion.div
                      className={cn(
                        "w-full bg-secondary/40 rounded-xl p-2.5 border border-border/50 transition-all duration-300",
                        status === "success"
                          ? "rounded-t-none border-t-0"
                          : "hover:border-emerald-500/30"
                      )}
                      animate={{
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        duration: 0.6,
                        ease: [0.32, 0.72, 0, 1] as const,
                      }}
                    >
                      <div className="space-y-1 w-full">
                        <motion.span
                          className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1] as const,
                          }}
                        >
                          <AtSign className="w-3 h-3" />
                          To
                        </motion.span>
                        <div className="flex flex-col gap-1.5">
                          <motion.div
                            className="flex items-center gap-2.5 group"
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.3,
                              ease: [0.22, 1, 0.36, 1] as const,
                            }}
                          >
                            <motion.span
                              className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-secondary border border-border text-sm font-medium text-foreground transition-colors duration-300"
                              whileHover={{
                                scale: 1.05,
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 10,
                              }}
                            >
                              {recipientName.charAt(0).toUpperCase()}
                            </motion.span>
                            <div className="flex flex-col items-start">
                              <motion.span
                                className="font-medium text-foreground tracking-tight"
                                initial={{
                                  opacity: status === "success" ? 1 : 0.7,
                                }}
                                animate={{
                                  opacity: status === "success" ? 1 : 0.7,
                                }}
                                transition={{
                                  duration: 0.3,
                                  ease: [0.22, 1, 0.36, 1] as const,
                                }}
                              >
                                {recipientName}
                              </motion.span>
                              <motion.span
                                className="text-xs text-muted-foreground"
                                initial={{ opacity: 1 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                  duration: 0.3,
                                  ease: [0.22, 1, 0.36, 1] as const,
                                }}
                              >
                                {recipientEmail}
                              </motion.span>
                            </div>
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                className="flex items-center justify-center gap-2 text-xs text-muted-foreground mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: 0.5,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${status}-message`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1] as const,
                    }}
                  >
                    {status === "sending" && "Subject: " + subject}
                    {status === "success" && `Delivered at ${timestamp}`}
                    {status === "error" && displayMessage}
                  </motion.span>
                </AnimatePresence>

                {status !== "sending" && (
                  <Tooltip>
                    <TooltipTrigger>
                      <Mail className="w-3 h-3 text-muted-foreground hover:text-foreground transition-colors" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">
                        {status === "success"
                          ? "Email delivered successfully"
                          : "Delivery failed. Check your connection or try again."}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </motion.div>

              {status !== "sending" && onComplete && (
                <div className="pt-3 flex justify-center">
                  <button
                    type="button"
                    onClick={onComplete}
                    className="btn-secondary text-xs py-1.5 px-4 min-h-[36px]"
                  >
                    Close
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
