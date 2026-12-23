"use client";

interface ProfileCardProps {
  profile: {
    title: React.ReactNode;
    description: React.ReactNode;
    role: string[];
  };
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground leading-snug">
          {profile.title}
        </h3>
        <p className="text-sm font-medium text-primary mt-1">
          {profile.role[0] ?? "Full-Stack Web Developer"}
        </p>
      </div>
      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
        {profile.description}
      </p>
    </div>
  );
}
