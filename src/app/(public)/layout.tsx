import type { ReactNode } from "react";
import { getSiteProfile, getSiteSettings } from "@/lib/data";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicFooter } from "@/components/layout/PublicFooter";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const [profile, settings] = await Promise.all([getSiteProfile(), getSiteSettings()]);

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ink-light">
      <PublicNavbar
        fullName={profile.fullName}
        locationShort={profile.locationShort}
        email={profile.email}
        linkedin={profile.socialLinks.linkedin}
        github={profile.socialLinks.github}
        medium={profile.socialLinks.medium}
      />
      <div className="flex-1 pt-[72px]">{children}</div>
      <PublicFooter profile={profile} settings={settings} />
    </div>
  );
}
