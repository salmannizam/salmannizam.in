import { getSiteProfile } from "@/lib/data";
import { ProfileManager } from "@/components/admin/ProfileManager";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const profile = await getSiteProfile();
  return <ProfileManager initialProfile={profile} />;
}
