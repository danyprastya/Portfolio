import { cn } from "@/lib/utils";
import emailFormSchema, { EmailFormData } from "@/utils/validation/email-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogHeader,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@radix-ui/react-label";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { Mail, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import AnimatedInput from "./AnimatedInput";
import { BorderTrail } from "./border-trail";
import { Button } from "./button";
import FileUpload from "./file-upload";
import { Textarea } from "./textarea";
import { useToast } from "./toast";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const EmailDialog = ({ email }: { email: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { addToast } = useToast();
  const [showBorderTrail, setShowBorderTrail] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailFormSchema),
  });

  const formValues = watch();

  const onSubmit = async (formData: EmailFormData) => {
    try {
      setShowBorderTrail(true);

      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("email", formData.email);
      submitData.append("subject", formData.subject);
      submitData.append("message", formData.message);

      attachedFiles.forEach((file, index) => {
        submitData.append(`attachment_${index}`, file);
      });

      const response = await fetch("/api/sendEmail", {
        method: "POST",
        body: submitData,
      });

      if (response.ok) {
        addToast({
          type: "success",
          title: "Message sent",
          description: "I usually reply within 24 hours.",
        });
        reset();
        setAttachedFiles([]);
        setIsOpen(false);
      } else {
        const errorData = await response.json();
        addToast({
          type: "error",
          title: "Could not send message",
          description: errorData.error || "Please try again in a moment.",
        });
      }
    } catch {
      addToast({
        type: "error",
        title: "Network error",
        description: "Check your connection or email me directly.",
      });
    } finally {
      setShowBorderTrail(false);
    }
  };

  const handleFileUpload = (file: File) => {
    setAttachedFiles((prev) => [...prev, file]);
    addToast({
      type: "success",
      title: "File attached",
      description: `${file.name} added to your message.`,
    });
  };

  const handleFileRemove = (fileIndex: number) => {
    setAttachedFiles((prev) => prev.filter((_, index) => index !== fileIndex));
    addToast({
      type: "info",
      title: "File removed",
      description: "Attachment removed.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button
                type="button"
                aria-label="Send an email to Dany"
                className={cn(
                  "w-12 h-12 p-0",
                  "bg-secondary/60 text-foreground",
                  "hover:bg-secondary hover:text-primary",
                  "border border-input",
                  "transition-colors duration-200 rounded-xl"
                )}
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </Button>
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-sm font-medium">
            <p>Send email</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <DialogContent
        className={cn(
          "sm:max-w-lg w-[95vw] max-h-[90vh] font-sans",
          "bg-card text-foreground",
          "border border-border",
          "flex flex-col"
        )}
      >
        {showBorderTrail && (
          <BorderTrail
            className="bg-primary/60 transition-opacity duration-300"
            size={120}
            transition={{
              ease: [0, 0.5, 0.8, 0.5] as const,
              duration: 2,
              repeat: Infinity,
            }}
            onAnimationComplete={() => setShowBorderTrail(false)}
          />
        )}

        <DialogHeader className="flex-shrink-0 pb-2">
          <DialogTitle className="font-sans text-lg sm:text-xl font-semibold text-foreground">
            Send an email
          </DialogTitle>
          <DialogDescription className="font-sans text-sm text-muted-foreground">
            Share a brief or attach a spec doc. I typically reply within a day.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-1">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4 py-2 font-sans"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <AnimatedInput
                  label="Name"
                  placeholder="Your name"
                  autoComplete="name"
                  value={formValues.name || ""}
                  onChange={(value) => setValue("name", value)}
                  disabled={isSubmitting}
                  className={cn(
                    errors.name && "border-red-400 focus:border-red-400"
                  )}
                />
                {errors.name && (
                  <span className="text-red-400 text-xs font-sans" role="alert">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <AnimatedInput
                  label="Email"
                  placeholder="email@example.com"
                  value={formValues.email || ""}
                  onChange={(value) => setValue("email", value)}
                  disabled={isSubmitting}
                  autoComplete="email"
                  className={cn(
                    errors.email && "border-red-400 focus:border-red-400"
                  )}
                />
                {errors.email && (
                  <span className="text-red-400 text-xs font-sans" role="alert">
                    {errors.email.message}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <AnimatedInput
                label="Subject"
                placeholder="Web application, integration, codebase review..."
                value={formValues.subject || ""}
                onChange={(value) => setValue("subject", value)}
                disabled={isSubmitting}
                autoComplete="off"
                className={cn(
                  errors.subject && "border-red-400 focus:border-red-400"
                )}
              />
              {errors.subject && (
                <span className="text-red-400 text-xs font-sans" role="alert">
                  {errors.subject.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="dialog-message"
                className="font-sans text-sm font-medium text-foreground"
              >
                Message
              </Label>
              <Textarea
                id="dialog-message"
                {...register("message")}
                placeholder="Tell me a bit about what you're building or what you'd like help with..."
                rows={3}
                className={cn(
                  "font-sans resize-none text-sm",
                  "bg-secondary/40 text-foreground",
                  "border-input focus:border-primary",
                  errors.message && "border-red-400 focus:border-red-400"
                )}
                disabled={isSubmitting}
              />
              {errors.message && (
                <span className="text-red-400 text-xs font-sans" role="alert">
                  {errors.message.message}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <Label className="font-sans text-sm font-medium text-foreground">
                Attachments (optional) · {attachedFiles.length} file
                {attachedFiles.length !== 1 ? "s" : ""} attached
              </Label>
              <FileUpload
                onUploadSuccess={handleFileUpload}
                onFileRemove={handleFileRemove}
                currentFiles={attachedFiles}
                acceptedFileTypes={[
                  "image/*",
                  "application/pdf",
                  ".doc",
                  ".docx",
                  ".txt",
                ]}
                maxFileSize={10 * 1024 * 1024}
                uploadDelay={0}
                className="w-full"
              />
            </div>
          </form>
        </div>

        <DialogFooter className="flex-shrink-0 pt-3 mt-2 border-t border-border/50">
          <Button
            type="submit"
            onClick={handleSubmit(onSubmit)}
            className="w-full btn-primary font-sans font-medium text-sm sm:text-base h-11 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              "Send email"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EmailDialog;
