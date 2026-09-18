import { cn } from "@/lib/utils";
import { Github, Linkedin } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    url: "https://github.com/danyprastya",
    hoverClass: "hover:bg-gray-700 hover:text-white",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/danyprastya",
    hoverClass: "hover:bg-blue-600 hover:text-white",
  },
];

const EnhancedSocialButton = ({
  className,
}: {
  className?: string;
}) => {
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
            "bg-secondary/60 text-muted-foreground",
            "border border-border/40",
            "transition-colors duration-200",
            link.hoverClass,
            className
          )}
        >
          <link.icon className="w-5 h-5" />
        </a>
      ))}
    </>
  );
};

export default EnhancedSocialButton;