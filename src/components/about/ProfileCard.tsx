"use client";

import Image from "next/image";

interface ProfileCardProps {
  profile: {
    imageUrl: string;
    title: React.ReactNode;
    description: React.ReactNode;
    role: string[];
  };
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="relative">
      {/* Photo + name row */}
      <div className="flex items-start gap-4 sm:gap-5">
        <div className="relative w-[100px] h-[135px] sm:w-[130px] sm:h-[175px] lg:w-[150px] lg:h-[200px] rounded-2xl overflow-hidden ring-2 ring-border/40 ring-offset-2 ring-offset-background flex-shrink-0">
          <Image
            src={profile.imageUrl}
            alt="Portrait of Dany Prastya, Software Engineer"
            fill
            className="object-cover"
            style={{ objectPosition: "center 20%" }}
            priority
          />
        </div>

        <div className="flex-1 min-w-0 pt-1">
          <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-foreground leading-snug">
            {profile.title}
          </h3>
          <p className="text-sm font-medium text-primary mt-1">
            {profile.role[0] ?? "Software Engineer"}
          </p>
          <p className="text-xs text-muted-foreground mt-1.5">
            B.Eng. Informatics Engineering · ITENAS Bandung
          </p>
        </div>
      </div>

      {/* Bio below */}
      <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
        {profile.description}
      </p>
    </div>
  );
}
