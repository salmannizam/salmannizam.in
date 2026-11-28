import { getSiteSettings } from "@/lib/data";
import { isSmtpConfigured } from "@/lib/mail";
import { SettingsManager } from "@/components/admin/SettingsManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();
  return (
    <SettingsManager
      initialSettings={settings}
      smtpConfigured={isSmtpConfigured()}
      storageProvider={(process.env.STORAGE_PROVIDER || "local").toLowerCase()}
    />
  );
}
