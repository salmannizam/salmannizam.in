import { revalidatePath } from "next/cache";
import { tryConnectDB } from "@/lib/db";
import { SiteProfile } from "@/models/SiteProfile";
import { Experience } from "@/models/Experience";
import { Project } from "@/models/Project";
import { GalleryAlbum } from "@/models/GalleryAlbum";
import { GalleryImage } from "@/models/GalleryImage";
import { BlogPost } from "@/models/BlogPost";
import { SiteSettings } from "@/models/SiteSettings";
import {
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SETTINGS,
  type BlogPostDTO,
  type ExperienceDTO,
  type GalleryAlbumDTO,
  type GalleryImageDTO,
  type ProfileDTO,
  type ProjectDTO,
  type SettingsDTO,
} from "@/lib/defaults";

export function revalidatePublicSite(): void {
  const paths = [
    "/",
    "/about",
    "/experience",
    "/projects",
    "/gallery",
    "/blog",
    "/contact",
    "/sitemap.xml",
  ];
  for (const p of paths) {
    try {
      revalidatePath(p);
    } catch {
      // safe during non-request scripts
    }
  }
}

export async function getSiteProfile(): Promise<ProfileDTO> {
  const connected = await tryConnectDB();
  if (!connected) return DEFAULT_PROFILE;

  const doc = await SiteProfile.findOne({ key: "primary" }).lean();
  if (!doc) return DEFAULT_PROFILE;

  return {
    fullName: doc.fullName || DEFAULT_PROFILE.fullName,
    professionalTitle: doc.professionalTitle || DEFAULT_PROFILE.professionalTitle,
    additionalExpertise: doc.additionalExpertise || DEFAULT_PROFILE.additionalExpertise,
    heroHeadline: doc.heroHeadline || DEFAULT_PROFILE.heroHeadline,
    heroSubheadline: doc.heroSubheadline || "",
    shortBio: doc.shortBio || DEFAULT_PROFILE.shortBio,
    fullBio: Array.isArray(doc.fullBio) && doc.fullBio.length ? doc.fullBio : DEFAULT_PROFILE.fullBio,
    careerJourney: doc.careerJourney || DEFAULT_PROFILE.careerJourney,
    entrepreneurialJourney: doc.entrepreneurialJourney || DEFAULT_PROFILE.entrepreneurialJourney,
    engineeringPhilosophy: doc.engineeringPhilosophy || DEFAULT_PROFILE.engineeringPhilosophy,
    interests: Array.isArray(doc.interests) ? doc.interests : DEFAULT_PROFILE.interests,
    portraitUrl: doc.portraitUrl || DEFAULT_PROFILE.portraitUrl,
    portraitAlt: doc.portraitAlt || DEFAULT_PROFILE.portraitAlt,
    location: doc.location || DEFAULT_PROFILE.location,
    locationShort: doc.locationShort || DEFAULT_PROFILE.locationShort,
    availabilityStatus: doc.availabilityStatus ?? DEFAULT_PROFILE.availabilityStatus,
    isAvailable: typeof doc.isAvailable === "boolean" ? doc.isAvailable : true,
    email: doc.email || DEFAULT_PROFILE.email,
    phone: doc.phone || "",
    showPhonePublicly: Boolean(doc.showPhonePublicly),
    socialLinks: {
      linkedin: doc.socialLinks?.linkedin || "",
      github: doc.socialLinks?.github || "",
      medium:
        typeof doc.socialLinks?.medium === "string"
          ? doc.socialLinks.medium
          : DEFAULT_PROFILE.socialLinks.medium,
      coderlala: doc.socialLinks?.coderlala || "",
      coderlalaTeam: doc.socialLinks?.coderlalaTeam || "",
      instagram: doc.socialLinks?.instagram || "",
      twitter: doc.socialLinks?.twitter || "",
    },
    showInstagramPublicly: Boolean(doc.showInstagramPublicly),
    showTwitterPublicly: Boolean(doc.showTwitterPublicly),
    skills: Array.isArray(doc.skills)
      ? [...doc.skills].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : DEFAULT_PROFILE.skills,
    education: Array.isArray(doc.education)
      ? [...doc.education].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : [],
    certifications: Array.isArray(doc.certifications)
      ? [...doc.certifications].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : [],
    milestones: Array.isArray(doc.milestones)
      ? [...doc.milestones].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : DEFAULT_PROFILE.milestones,
  };
}

export async function getSiteSettings(): Promise<SettingsDTO> {
  const connected = await tryConnectDB();
  if (!connected) return DEFAULT_SETTINGS;

  const doc = await SiteSettings.findOne({ key: "primary" }).lean();
  if (!doc) return DEFAULT_SETTINGS;

  return {
    siteName: doc.siteName || DEFAULT_SETTINGS.siteName,
    canonicalUrl: (doc.canonicalUrl || DEFAULT_SETTINGS.canonicalUrl)
      .replace(/\/+$/, "")
      .replace(/^https?:\/\/www\./i, "https://"),
    defaultSeoTitle: doc.defaultSeoTitle || DEFAULT_SETTINGS.defaultSeoTitle,
    defaultSeoDescription: doc.defaultSeoDescription || DEFAULT_SETTINGS.defaultSeoDescription,
    defaultOgImage: doc.defaultOgImage || DEFAULT_SETTINGS.defaultOgImage,
    twitterHandle: doc.twitterHandle || "",
    googleSiteVerification:
      doc.googleSiteVerification || process.env.GOOGLE_SITE_VERIFICATION || "",
    gaMeasurementId: doc.gaMeasurementId || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    robotsIndex: typeof doc.robotsIndex === "boolean" ? doc.robotsIndex : true,
    footerTagline: doc.footerTagline || DEFAULT_SETTINGS.footerTagline,
    contactResponseTime: doc.contactResponseTime || DEFAULT_SETTINGS.contactResponseTime,
  };
}

export async function getPublishedExperiences(): Promise<ExperienceDTO[]> {
  const connected = await tryConnectDB();
  if (!connected) return DEFAULT_EXPERIENCES;

  const count = await Experience.countDocuments();
  if (count === 0) return DEFAULT_EXPERIENCES;

  const docs = await Experience.find({ published: true }).sort({ order: 1, createdAt: -1 }).lean();
  return docs.map((d) => ({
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
}

export async function getPublishedProjects(): Promise<ProjectDTO[]> {
  const connected = await tryConnectDB();
  if (!connected) return DEFAULT_PROJECTS;

  const count = await Project.countDocuments();
  if (count === 0) return DEFAULT_PROJECTS;

  const docs = await Project.find({ published: true }).sort({ order: 1, createdAt: -1 }).lean();
  return docs.map((d) => ({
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
    updatedAt: d.updatedAt ? new Date(d.updatedAt).toISOString() : undefined,
  }));
}

export async function getPublishedProjectBySlug(slug: string): Promise<ProjectDTO | null> {
  const projects = await getPublishedProjects();
  return projects.find((p) => p.slug === slug) || null;
}

export async function getPublishedGalleryAlbums(): Promise<GalleryAlbumDTO[]> {
  const connected = await tryConnectDB();
  if (!connected) return [];

  const docs = await GalleryAlbum.find({ published: true }).sort({ order: 1, name: 1 }).lean();
  return docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    slug: d.slug,
    description: d.description || "",
    order: d.order ?? 0,
    published: Boolean(d.published),
  }));
}

export async function getPublishedGalleryImages(options?: {
  albumSlug?: string;
  limit?: number;
  page?: number;
  featuredOnly?: boolean;
}): Promise<{ items: GalleryImageDTO[]; total: number; hasMore: boolean }> {
  const connected = await tryConnectDB();
  if (!connected) return { items: [], total: 0, hasMore: false };

  const filter: Record<string, unknown> = { published: true };
  if (options?.albumSlug && options.albumSlug !== "all") {
    filter.albumSlug = options.albumSlug;
  }
  if (options?.featuredOnly) {
    filter.featured = true;
  }

  const limit = options?.limit ?? 18;
  const page = Math.max(1, options?.page ?? 1);
  const skip = (page - 1) * limit;

  const [docs, total] = await Promise.all([
    GalleryImage.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    GalleryImage.countDocuments(filter),
  ]);

  const items: GalleryImageDTO[] = docs.map((d) => ({
    id: String(d._id),
    title: d.title,
    caption: d.caption || "",
    altText: d.altText || d.title,
    imageUrl: d.imageUrl,
    thumbnailUrl: d.thumbnailUrl || d.imageUrl,
    width: d.width || 1200,
    height: d.height || 900,
    albumId: d.albumId ? String(d.albumId) : null,
    albumName: d.albumName || "General",
    albumSlug: d.albumSlug || "general",
    takenDate: d.takenDate || "",
    location: d.location || "",
    order: d.order ?? 0,
    published: Boolean(d.published),
    featured: Boolean(d.featured),
    createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : undefined,
  }));

  return {
    items,
    total,
    hasMore: skip + items.length < total,
  };
}

export async function getPublishedBlogPosts(options?: {
  category?: string;
  search?: string;
  limit?: number;
}): Promise<BlogPostDTO[]> {
  const connected = await tryConnectDB();
  if (!connected) return [];

  const filter: Record<string, unknown> = { status: "published" };
  if (options?.category && options.category !== "all") {
    filter.category = options.category;
  }
  if (options?.search && options.search.trim().length > 0) {
    const safeRegex = options.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: { $regex: safeRegex, $options: "i" } },
      { excerpt: { $regex: safeRegex, $options: "i" } },
      { tags: { $regex: safeRegex, $options: "i" } },
    ];
  }

  let query = BlogPost.find(filter).sort({ featured: -1, publishedAt: -1, createdAt: -1 });
  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const docs = await query.lean();
  return docs.map(serializeBlogPost);
}

export async function getBlogPostBySlug(
  slug: string,
  allowDraft = false
): Promise<BlogPostDTO | null> {
  const connected = await tryConnectDB();
  if (!connected) return null;

  const filter: Record<string, unknown> = { slug };
  if (!allowDraft) {
    filter.status = "published";
  }

  const doc = await BlogPost.findOne(filter).lean();
  if (!doc) return null;
  return serializeBlogPost(doc);
}

export async function getRelatedBlogPosts(
  currentId: string,
  category: string,
  limit = 3
): Promise<BlogPostDTO[]> {
  const connected = await tryConnectDB();
  if (!connected) return [];

  const docs = await BlogPost.find({
    status: "published",
    _id: { $ne: currentId },
  })
    .sort({ publishedAt: -1 })
    .limit(12)
    .lean();

  const sorted = [...docs].sort((a, b) => {
    const aSame = a.category === category ? 1 : 0;
    const bSame = b.category === category ? 1 : 0;
    return bSame - aSame;
  });

  return sorted.slice(0, limit).map(serializeBlogPost);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function serializeBlogPost(doc: any): BlogPostDTO {
  return {
    id: String(doc._id),
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt || "",
    content: doc.content || "",
    coverImage: doc.coverImage || "",
    coverAlt: doc.coverAlt || doc.title,
    category: doc.category || "Engineering",
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    authorName: doc.authorName || "Salman Nizam",
    readingTimeMinutes: doc.readingTimeMinutes || 1,
    status: doc.status === "published" ? "published" : "draft",
    featured: Boolean(doc.featured),
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : null,
    seoTitle: doc.seoTitle || "",
    seoDescription: doc.seoDescription || "",
    ogImage: doc.ogImage || "",
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}
