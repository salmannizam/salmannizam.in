import { connectDB } from "@/lib/db";
import { Project } from "@/models/Project";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import type { ProjectDTO } from "@/lib/defaults";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  await connectDB();
  const docs = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
  const projects: ProjectDTO[] = docs.map((d) => ({
    id: String(d._id),
    title: d.title,
    slug: d.slug,
    tagline: d.tagline || "",
    description: d.description || "",
    problemSolved: d.problemSolved || "",
    solution: d.solution || "",
    roleAndContribution: d.roleAndContribution || [],
    outcome: d.outcome || "",
    technologies: d.technologies || [],
    category: d.category || "Full-Stack Platform",
    coverImage: d.coverImage || "",
    screenshots: (d.screenshots || []).map((s) => ({
      url: s.url,
      alt: s.alt || "",
      caption: s.caption || "",
    })),
    liveUrl: d.liveUrl || "",
    extraLinks: (d.extraLinks || []).map((l) => ({ label: l.label, url: l.url })),
    githubUrl: d.githubUrl || "",
    featured: Boolean(d.featured),
    published: Boolean(d.published),
    order: d.order ?? 0,
    seoTitle: d.seoTitle || "",
    seoDescription: d.seoDescription || "",
  }));

  return <ProjectsManager initialProjects={projects} />;
}
