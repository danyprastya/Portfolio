"use client";

import {
  FolderCode,
  HeadsetIcon,
  HomeIcon,
  CircleUser,
  Layers,
} from "lucide-react";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/dock";
import Link from "next/link";
import { useState, useEffect } from "react";

const data = [
  {
    title: "Home",
    icon: <HomeIcon className="h-full w-full text-foreground" aria-hidden="true" />,
    href: "#hero",
    sectionId: "hero",
  },
  {
    title: "About",
    icon: <CircleUser className="h-full w-full text-foreground" aria-hidden="true" />,
    href: "#about",
    sectionId: "about",
  },
  {
    title: "Services",
    icon: <Layers className="h-full w-full text-foreground" aria-hidden="true" />,
    href: "#services",
    sectionId: "services",
  },
  {
    title: "Work",
    icon: <FolderCode className="h-full w-full text-foreground" aria-hidden="true" />,
    href: "#projects",
    sectionId: "projects",
  },
  {
    title: "Contact",
    icon: <HeadsetIcon className="h-full w-full text-foreground" aria-hidden="true" />,
    href: "#contact",
    sectionId: "contact",
  },
];

export function DockNavigation() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = data.map((d) => d.sectionId);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      aria-label="Primary navigation"
      className="bottom-2 left-1/2 max-w-full hidden lg:block fixed -translate-x-1/2 z-50"
    >
      <Dock className="items-end pb-3">
        {data.map((item) => {
          const isActive = activeSection === item.sectionId;
          return (
            <Link
              key={item.sectionId}
              href={item.href}
              aria-label={item.title}
              aria-current={isActive ? "location" : undefined}
              className="rounded-full"
            >
              <DockItem
                className={`aspect-square rounded-full transition-colors duration-200 border ${
                  isActive
                    ? "bg-primary/25 border-primary"
                    : "bg-secondary border-input hover:border-primary/60"
                }`}
              >
                <DockLabel>{item.title}</DockLabel>
                <DockIcon>{item.icon}</DockIcon>
              </DockItem>
            </Link>
          );
        })}
      </Dock>
    </nav>
  );
}
