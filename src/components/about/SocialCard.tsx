"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { MapPin, Clock3, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import EnhancedSocialButton from "@/components/ui/social-button";
import EmailDialog from "@/components/ui/email-button";

interface SocialCardProps {
  social: {
    contacts: { whatsapp: string; email: string };
    socials: Array<{
      name: string;
      url: string;
      icon: React.ComponentType<any>;
      color: string;
    }>;
    availability: {
      status: "available" | "busy" | "unavailable";
      location: string;
      timezone: string;
    };
  };
}

const statusColor = (status: string) => {
  switch (status) {
    case "available": return "bg-emerald-500";
    case "busy": return "bg-amber-500";
    case "unavailable": return "bg-red-500";
    default: return "bg-muted-foreground";
  }
};

export function SocialCard({ social }: SocialCardProps) {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi Dany! I'm interested in discussing a project with you."
    );
    window.open(
      `https://wa.me/${social.contacts.whatsapp.replace(/[^\d]/g, "")}?text=${message}`,
      "_blank"
    );
  };

  return (
    <div className="space-y-5">
      {/* Availability + location */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/40 border border-border/30">
          <div className="relative flex-shrink-0">
            <div className={cn("w-2.5 h-2.5 rounded-full", statusColor(social.availability.status))} />
            <div className={cn("absolute inset-0 w-2.5 h-2.5 rounded-full animate-ping opacity-60", statusColor(social.availability.status))} />
          </div>
          <span className="text-sm font-medium text-foreground">Open to work</span>
        </div>

        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            {social.availability.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock3 className="w-3.5 h-3.5 flex-shrink-0" />
            {social.availability.timezone}
          </span>
        </div>
      </div>

      {/* Contact buttons — all always visible, wrap on small screens */}
      <div className="flex flex-wrap items-center gap-2">
        {/* WhatsApp */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={handleWhatsApp}
                aria-label="WhatsApp Chat"
                className={cn(
                  "w-12 h-12 p-0 flex-shrink-0",
                  "bg-secondary/60 text-muted-foreground",
                  "hover:bg-emerald-600 hover:text-white",
                  "border border-border/40",
                  "transition-colors duration-200 rounded-xl"
                )}
              >
                <Phone className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top" className="text-sm">
              WhatsApp
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Email */}
        <EmailDialog email={social.contacts.email} />

        {/* GitHub + LinkedIn — always visible */}
        <EnhancedSocialButton />
      </div>
    </div>
  );
}
