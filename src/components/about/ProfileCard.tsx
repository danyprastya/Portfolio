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
    <div className="pt-2 relative">
      <div className="grid grid-flow-col justify-center items-center grid-rows-3 gap-4">
        <div className="row-span-3 justify-center items-center flex relative w-full h-full">
          <div className="relative w-[150px] h-[200px] sm:w-[170px] sm:h-[230px] rounded-2xl overflow-hidden ring-2 ring-border/40 ring-offset-2 ring-offset-background flex-shrink-0">
            <Image
              src={profile.imageUrl}
              alt="Dany Prastya - Software Engineer"
              fill
              className="object-cover"
              style={{ objectPosition: "center 20%" }}
              priority
            />
          </div>
        </div>

        <div className="leading-tight col-span-2 gap-2">
          <h3 className="">{profile.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Full Stack Developer
          </p>
        </div>

        <div className="text-left col-span-2 row-span-2 text-sm text-muted-foreground leading-relaxed">
          {profile.description}
        </div>
      </div>
    </div>
  );
}
