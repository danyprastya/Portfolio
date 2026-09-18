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
      <div className="flex items-start gap-4">
        <div className="relative w-[120px] h-[160px] sm:w-[150px] sm:h-[200px] rounded-2xl overflow-hidden ring-2 ring-border/40 ring-offset-2 ring-offset-background flex-shrink-0">
          <Image
            src={profile.imageUrl}
            alt="Dany Prastya - Software Engineer"
            fill
            className="object-cover"
            style={{ objectPosition: "center 20%" }}
            priority
          />
        </div>

        <div className="flex-1 min-w-0 pt-1">
          <h3 className="text-base sm:text-lg font-semibold text-foreground leading-tight">
            {profile.title}
          </h3>
          <p className="text-sm text-primary mt-1">Full Stack Developer</p>
        </div>
      </div>

      {/* Bio below */}
      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
        {profile.description}
      </p>
    </div>
  );
}
