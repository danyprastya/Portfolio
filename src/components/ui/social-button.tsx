import { cn } from "@/lib/utils";
import { Github, Linkedin } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub profile",
    url: "https://github.com/danyprastya",
    hoverClass: "hover:bg-secondary hover:text-primary",
  },
  {
    icon: Linkedin,
    label: "LinkedIn profile",
    url: "https://www.linkedin.com/in/danyprastya",
    hoverClass: "hover:bg-blue-600 hover:text-white",
  },
];

const EnhancedSocialButton = ({ className }: { className?: string }) => {
  return (
    <>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className={cn(
            "w-12 h-12 flex items-center justify-center rounded-xl",
            "bg-secondary/60 text-foreground",
            "border border-input",
            "transition-colors duration-200",
            link.hoverClass,
            className
          )}
        >
          <link.icon className="w-5 h-5" aria-hidden="true" />
        </a>
      ))}
    </>
  );
};

export default EnhancedSocialButton;
