"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, Copy, Check, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import EmailSendingStatus from "@/components/ui/email-sending-status";
import socialData from "@/data/social.json";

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
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className={cn(
          "block text-xs font-mono-meta transition-colors duration-200",
          isFocused ? "text-primary" : "text-muted-foreground"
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
            "w-full min-h-[46px] bg-transparent border-0 border-b border-input px-1 py-2.5 transition-colors duration-200",
            "text-foreground text-base",
            "placeholder:text-muted-foreground/65",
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
          className="flex items-center gap-1.5 text-red-400 text-sm pt-1"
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
  rows = 4,
}: FieldProps & { rows?: number }) => {
  const [isFocused, setIsFocused] = useState(false);
  const errorId = `${id}-error`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className={cn(
          "block text-xs font-mono-meta transition-colors duration-200",
          isFocused ? "text-primary" : "text-muted-foreground"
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
            "placeholder:text-muted-foreground/65",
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
          className="flex items-center gap-1.5 text-red-400 text-sm pt-1"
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
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const copyEmailAddress = async () => {
    try {
      await navigator.clipboard.writeText(socialData.personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${socialData.personal.email}`;
    }
  };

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
          result.error ||
            "Could not send your message. Please try again or email me directly."
        );
      }
    } catch {
      setEmailStatus("error");
      setErrorMessage(
        "Network error while sending. Check your connection or reach out directly via email."
      );
    }
  };

  const whatsappUrl = `https://wa.me/${socialData.contact.whatsapp.number.replace(
    /^0/,
    "62"
  )}?text=${encodeURIComponent(socialData.contact.whatsapp.message)}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative section-padding scroll-mt-16"
    >
      {/* Modal backdrop */}
      <AnimatePresence>
        {emailStatus && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={
              emailStatus !== "sending" ? handleStatusComplete : undefined
            }
            className="fixed inset-0 bg-black/55 backdrop-blur-sm z-40"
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
              recipientEmail={socialData.personal.email}
              subject={currentFormData.subject}
              errorMessage={errorMessage}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 cols: Editorial prompt + direct contact ledger */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="font-mono-meta text-xs text-primary block">
                06 / CONTACT
              </span>
              <h2 id="contact-heading" className="heading-lg text-foreground">
                Have a project in mind?
              </h2>
              <p className="body-base">
                Send a short note about what you&apos;re building, a link to an
                existing site, or a rough timeline. I read every message myself
                and usually reply within 24 hours.
              </p>
            </div>

            {/* Direct Contact Channels Ledger */}
            <div className="border border-border/70 rounded-lg bg-card/50 divide-y divide-border/60">
              <div className="p-5 space-y-2">
                <span className="font-mono-meta text-xs text-muted-foreground block">
                  DIRECT EMAIL
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${socialData.personal.email}`}
                    className="text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors break-all"
                  >
                    {socialData.personal.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmailAddress}
                    className="min-h-[38px] px-3 py-1.5 rounded-md border border-input bg-secondary/40 text-xs font-medium text-foreground hover:border-primary hover:text-primary inline-flex items-center gap-1.5 transition-colors"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono-meta text-xs text-muted-foreground block">
                    WHATSAPP
                  </span>
                  <span className="text-sm text-foreground mt-1 block">
                    {socialData.personal.phone}
                  </span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3.5 rounded-md border border-input text-xs font-medium text-foreground hover:border-primary hover:text-primary inline-flex items-center gap-1 transition-colors"
                >
                  <span>Message</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="px-5 py-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>Available for work · Bandung (UTC+7)</span>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 border border-border/70 rounded-lg bg-card/35 p-6 sm:p-8 lg:p-10"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-7"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <MinimalInput
                  id="contact-name"
                  label="01 / YOUR NAME"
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
                  label="02 / EMAIL ADDRESS"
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
                label="03 / SUBJECT"
                placeholder="New web app, workflow automation, site update..."
                value={formValues.subject || ""}
                onChange={(value) =>
                  setValue("subject", value, {
                    shouldValidate: !!errors.subject,
                  })
                }
                disabled={isSubmitting}
                autoComplete="off"
                error={errors.subject?.message}
              />

              <MinimalTextarea
                id="contact-message"
                label="04 / PROJECT DETAILS"
                placeholder="Tell me a bit about what you want to build, your timeline, or what isn't working right now..."
                value={formValues.message || ""}
                onChange={(value) =>
                  setValue("message", value, {
                    shouldValidate: !!errors.message,
                  })
                }
                disabled={isSubmitting}
                rows={4}
                error={errors.message?.message}
              />

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary inline-flex items-center justify-center w-full sm:w-auto text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending message..." : "Send message"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
