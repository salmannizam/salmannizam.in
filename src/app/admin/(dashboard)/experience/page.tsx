import { connectDB } from "@/lib/db";
import { Experience } from "@/models/Experience";
import { ExperienceManager } from "@/components/admin/ExperienceManager";
import type { ExperienceDTO } from "@/lib/defaults";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  await connectDB();
  const docs = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
  const items: ExperienceDTO[] = docs.map((d) => ({
    id: String(d._id),
    company: d.company,
    position: d.position,
    startDate: d.startDate || "",
    endDate: d.endDate || "",
    isCurrent: Boolean(d.isCurrent),
    dateLabel: d.dateLabel || "",
    location: d.location || "",
    description: d.description || "",
    responsibilities: d.responsibilities || [],
    achievements: d.achievements || [],
    technologies: d.technologies || [],
    companyWebsite: d.companyWebsite || "",
    companyLogo: d.companyLogo || "",
    order: d.order ?? 0,
    published: Boolean(d.published),
  }));

  return <ExperienceManager initialItems={items} />;
}
