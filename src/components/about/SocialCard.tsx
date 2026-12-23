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
    case "available":
      return "bg-emerald-500";
    case "busy":
      return "bg-amber-500";
    case "unavailable":
      return "bg-red-500";
    default:
      return "bg-muted-foreground";
  }
};

const statusLabel = (status: string) => {
  switch (status) {
    case "available":
      return "Open to engineering work";
    case "busy":
      return "Limited availability";
    case "unavailable":
      return "Currently booked";
    default:
      return "Open to work";
  }
};

export function SocialCard({ social }: SocialCardProps) {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi Dany, I came across your portfolio and wanted to talk about an engineering project."
    );
    window.open(
      `https://wa.me/${social.contacts.whatsapp.replace(/[^\d]/g, "")}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="space-y-5">
      {/* Availability + location — static real-state dot, no endless ping */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/40 border border-border/50">
          <span
            className={cn(
              "w-2.5 h-2.5 rounded-full flex-shrink-0",
              statusColor(social.availability.status)
            )}
            aria-hidden="true"
          />
          <span className="text-sm font-medium text-foreground">
            {statusLabel(social.availability.status)}
          </span>
        </div>

        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            {social.availability.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock3 className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            {social.availability.timezone}
          </span>
        </div>
      </div>

      {/* Contact buttons — >=48px tap targets, >=3:1 border contrast */}
      <div className="flex flex-wrap items-center gap-2.5">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                onClick={handleWhatsApp}
                aria-label="Message Dany on WhatsApp"
                className={cn(
                  "w-12 h-12 p-0 flex-shrink-0",
                  "bg-secondary/60 text-foreground",
                  "hover:bg-emerald-700 hover:text-white",
                  "border border-input",
                  "transition-colors duration-200 rounded-xl"
                )}
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="top" className="text-sm">
              WhatsApp
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <EmailDialog email={social.contacts.email} />

        <EnhancedSocialButton />
      </div>
    </div>
  );
}
