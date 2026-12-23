"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import EmailSendingStatus from "@/components/ui/email-sending-status";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(50, "Name must be under 50 characters."),
  email: z.string().email("Please enter a valid email address."),
  subject: z
    .string()
    .min(5, "Subject must be at least 5 characters.")
    .max(100, "Subject must be under 100 characters."),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters.")
    .max(1000, "Message must be under 1000 characters."),
});

type ContactFormData = z.infer<typeof contactSchema>;
type EmailStatus = "sending" | "success" | "error";

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
  autoComplete?: string;
  type?: string;
}

const MinimalInput = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
  error,
  autoComplete = "off",
  type = "text",
}: FieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className={cn(
          "block text-sm font-medium transition-colors duration-200",
          isFocused ? "text-primary" : "text-foreground"
        )}
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "w-full min-h-[44px] bg-transparent border-0 border-b border-input px-1 py-2.5 transition-colors duration-200",
            "text-foreground text-base",
            "placeholder:text-muted-foreground/70",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            isFocused && "border-primary",
            error && "border-red-400"
          )}
        />

        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-primary pointer-events-none"
          initial={{ width: 0 }}
          animate={{ width: isFocused ? "100%" : "0%" }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-red-400 text-sm"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

const MinimalTextarea = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
  error,
  rows = 5,
}: FieldProps & { rows?: number }) => {
  const [isFocused, setIsFocused] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className={cn(
          "block text-sm font-medium transition-colors duration-200",
          isFocused ? "text-primary" : "text-foreground"
        )}
      >
        {label}
      </label>

      <div className="relative">
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          rows={rows}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "w-full bg-transparent border-0 border-b border-input px-1 py-2.5 transition-colors duration-200",
            "text-foreground text-base leading-relaxed",
            "placeholder:text-muted-foreground/70",
            "disabled:opacity-50 disabled:cursor-not-allowed resize-y",
            isFocused && "border-primary",
            error && "border-red-400"
          )}
        />

        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-primary pointer-events-none"
          initial={{ width: 0 }}
          animate={{ width: isFocused ? "100%" : "0%" }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-red-400 text-sm"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};

export default function Contact() {
  const [emailStatus, setEmailStatus] = useState<EmailStatus | null>(null);
  const [currentFormData, setCurrentFormData] =
    useState<ContactFormData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const formValues = watch();

  const handleStatusComplete = () => {
    setEmailStatus(null);
    setCurrentFormData(null);
  };

  // Allow dismissing status modal with Escape key (R-26, R-32)
  useEffect(() => {
    if (!emailStatus || emailStatus === "sending") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setEmailStatus(null);
        setCurrentFormData(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [emailStatus]);

  const onSubmit = async (formData: ContactFormData) => {
    setCurrentFormData(formData);
    setEmailStatus("sending");

    try {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("email", formData.email);
      submitData.append("subject", formData.subject);
      submitData.append("message", formData.message);

      const response = await fetch("/api/sendEmail", {
        method: "POST",
        body: submitData,
      });

      const result = await response.json();

      if (response.ok) {
        setEmailStatus("success");
        setTimeout(() => {
          reset();
          setEmailStatus(null);
          setCurrentFormData(null);
        }, 3000);
      } else {
        setEmailStatus("error");
        setErrorMessage(
          result.error || "Could not send your message. Please try again or email me directly."
        );
      }
    } catch {
      setEmailStatus("error");
      setErrorMessage(
        "Network error while sending. Check your connection or reach out directly via email."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative section-padding min-h-[85vh] flex items-center justify-center scroll-mt-16"
    >
      {/* Modal backdrop */}
      <AnimatePresence>
        {emailStatus && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={emailStatus !== "sending" ? handleStatusComplete : undefined}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Email Status Modal */}
      <AnimatePresence>
        {emailStatus && currentFormData && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Message delivery status"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <EmailSendingStatus
              status={emailStatus}
              onComplete={handleStatusComplete}
              senderName={currentFormData.name}
              senderEmail={currentFormData.email}
              recipientName="Dany Prastya"
              recipientEmail="danyprastyaalhakim@gmail.com"
              subject={currentFormData.subject}
              errorMessage={errorMessage}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-custom max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-left">
          <h2 className="heading-lg text-foreground">
            Tell me what you&apos;re building
          </h2>
          <p className="body-base mt-2 max-w-2xl">
            Send over a short brief, a link to an existing repo, or a rough
            timeline. I read every message myself and usually reply within 24
            hours.
          </p>
          <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
            <span
              className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0"
              aria-hidden="true"
            />
            <span>Available for engineering roles &amp; contracts · UTC+7</span>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8 pb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <MinimalInput
                id="contact-name"
                label="Your name"
                placeholder="Your name"
                value={formValues.name || ""}
                onChange={(value) =>
                  setValue("name", value, { shouldValidate: !!errors.name })
                }
                disabled={isSubmitting}
                autoComplete="name"
                error={errors.name?.message}
              />

              <MinimalInput
                id="contact-email"
                label="Email address"
                placeholder="email@example.com"
                type="email"
                value={formValues.email || ""}
                onChange={(value) =>
                  setValue("email", value, { shouldValidate: !!errors.email })
                }
                disabled={isSubmitting}
                autoComplete="email"
                error={errors.email?.message}
              />
            </div>

            <MinimalInput
              id="contact-subject"
              label="Subject"
              placeholder="Web application, backend pipeline, codebase support..."
              value={formValues.subject || ""}
              onChange={(value) =>
                setValue("subject", value, { shouldValidate: !!errors.subject })
              }
              disabled={isSubmitting}
              autoComplete="off"
              error={errors.subject?.message}
            />

            <MinimalTextarea
              id="contact-message"
              label="Project details"
              placeholder="Describe what you're trying to build, what stack it's on (if any), and your target timeline..."
              value={formValues.message || ""}
              onChange={(value) =>
                setValue("message", value, { shouldValidate: !!errors.message })
              }
              disabled={isSubmitting}
              rows={5}
              error={errors.message?.message}
            />

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary inline-flex items-center justify-center gap-2.5 w-full sm:w-auto text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending message..." : "Send message"}
              </button>

              <p className="text-xs text-muted-foreground">
                Prefer direct email?{" "}
                <a
                  href="mailto:danyprastyaalhakim@gmail.com"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  danyprastyaalhakim@gmail.com
                </a>
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
