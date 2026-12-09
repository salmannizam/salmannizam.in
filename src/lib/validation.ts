import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("/")) return true;
      try {
        const u = new URL(val);
        return u.protocol === "http:" || u.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Must be a valid http(s) URL or relative path" }
  );

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(200),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
});

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  company: z.string().trim().max(120).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  subject: z.string().trim().min(3, "Please enter a brief subject").max(180),
  message: z
    .string()
    .trim()
    .min(15, "Please share a bit more detail (at least 15 characters)")
    .max(5000),
  website: z.string().max(100).optional().default(""), // Honeypot trap
  startedAt: z.number().optional(),
});

export const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  professionalTitle: z.string().trim().min(5).max(240),
  additionalExpertise: z.string().trim().max(160).optional().default(""),
  heroHeadline: z.string().trim().min(5).max(240),
  heroSubheadline: z.string().trim().max(400).optional().default(""),
  shortBio: z.string().trim().min(10).max(1200),
  fullBio: z.array(z.string().trim().min(1)).default([]),
  careerJourney: z.string().trim().max(4000).optional().default(""),
  entrepreneurialJourney: z.string().trim().max(4000).optional().default(""),
  engineeringPhilosophy: z.string().trim().max(4000).optional().default(""),
  interests: z.array(z.string().trim().min(1)).default([]),
  portraitUrl: optionalUrl.default("/images/salman-nizam-portrait.webp"),
  portraitAlt: z.string().trim().max(240).optional().default(""),
  location: z.string().trim().max(160).default("Gurugram, Haryana, India"),
  locationShort: z.string().trim().max(100).default("Gurugram, India"),
  availabilityStatus: z.string().trim().max(240).optional().default(""),
  isAvailable: z.boolean().default(true),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().max(40).optional().default(""),
  showPhonePublicly: z.boolean().default(false),
  socialLinks: z.object({
    linkedin: optionalUrl.default(""),
    github: optionalUrl.default(""),
    medium: optionalUrl.default(""),
    coderlala: optionalUrl.default(""),
    coderlalaTeam: optionalUrl.default(""),
    instagram: optionalUrl.default(""),
    twitter: optionalUrl.default(""),
  }),
  showInstagramPublicly: z.boolean().default(false),
  showTwitterPublicly: z.boolean().default(false),
  skills: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(80),
        category: z.string().trim().min(1).max(80),
        summary: z.string().trim().max(240).optional().default(""),
        order: z.number().int().default(0),
      })
    )
    .default([]),
  education: z
    .array(
      z.object({
        degree: z.string().trim().min(1).max(160),
        field: z.string().trim().max(160).optional().default(""),
        institution: z.string().trim().min(1).max(180),
        location: z.string().trim().max(120).optional().default(""),
        startYear: z.string().trim().max(20).optional().default(""),
        endYear: z.string().trim().max(20).optional().default(""),
        description: z.string().trim().max(600).optional().default(""),
        order: z.number().int().default(0),
      })
    )
    .default([]),
  certifications: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(180),
        issuer: z.string().trim().min(1).max(160),
        year: z.string().trim().max(20).optional().default(""),
        credentialUrl: optionalUrl.default(""),
        order: z.number().int().default(0),
      })
    )
    .default([]),
  milestones: z
    .array(
      z.object({
        year: z.string().trim().min(1).max(40),
        title: z.string().trim().min(1).max(180),
        description: z.string().trim().min(1).max(600),
        order: z.number().int().default(0),
      })
    )
    .default([]),
});

export const experienceSchema = z.object({
  company: z.string().trim().min(2).max(180),
  position: z.string().trim().min(2).max(180),
  startDate: z.string().trim().max(60).optional().default(""),
  endDate: z.string().trim().max(60).optional().default(""),
  isCurrent: z.boolean().default(false),
  dateLabel: z.string().trim().max(100).optional().default(""),
  location: z.string().trim().max(140).optional().default(""),
  description: z.string().trim().max(2000).optional().default(""),
  responsibilities: z.array(z.string().trim().min(1)).default([]),
  achievements: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).default([]),
  companyWebsite: optionalUrl.default(""),
  companyLogo: optionalUrl.default(""),
  order: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(180),
  slug: z.string().trim().max(180).optional().default(""),
  tagline: z.string().trim().max(260).optional().default(""),
  description: z.string().trim().min(10).max(2000),
  problemSolved: z.string().trim().max(4000).optional().default(""),
  solution: z.string().trim().max(4000).optional().default(""),
  roleAndContribution: z.array(z.string().trim().min(1)).default([]),
  outcome: z.string().trim().max(3000).optional().default(""),
  technologies: z.array(z.string().trim().min(1)).default([]),
  category: z.string().trim().min(2).max(80).default("Full-Stack Platform"),
  coverImage: optionalUrl.default(""),
  screenshots: z
    .array(
      z.object({
        url: optionalUrl,
        alt: z.string().trim().max(200).default(""),
        caption: z.string().trim().max(260).optional().default(""),
      })
    )
    .default([]),
  liveUrl: optionalUrl.default(""),
  extraLinks: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(80),
        url: optionalUrl,
      })
    )
    .default([]),
  githubUrl: optionalUrl.default(""),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
  order: z.number().int().default(0),
  seoTitle: z.string().trim().max(180).optional().default(""),
  seoDescription: z.string().trim().max(320).optional().default(""),
});

export const galleryAlbumSchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().max(120).optional().default(""),
  description: z.string().trim().max(400).optional().default(""),
  order: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const galleryImageSchema = z.object({
  title: z.string().trim().min(1).max(180),
  caption: z.string().trim().max(500).optional().default(""),
  altText: z.string().trim().max(240).optional().default(""),
  imageUrl: optionalUrl,
  thumbnailUrl: optionalUrl,
  width: z.number().int().positive().default(1200),
  height: z.number().int().positive().default(900),
  albumId: z.string().nullable().optional().default(null),
  albumName: z.string().trim().max(100).optional().default("General"),
  albumSlug: z.string().trim().max(100).optional().default("general"),
  takenDate: z.string().trim().max(60).optional().default(""),
  location: z.string().trim().max(140).optional().default(""),
  order: z.number().int().default(0),
  published: z.boolean().default(true),
  featured: z.boolean().default(false),
  storageKey: z.string().max(260).optional().default(""),
  thumbStorageKey: z.string().max(260).optional().default(""),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(220),
  slug: z.string().trim().max(220).optional().default(""),
  excerpt: z.string().trim().max(500).optional().default(""),
  content: z.string().min(1, "Article content cannot be empty"),
  coverImage: optionalUrl.default(""),
  coverAlt: z.string().trim().max(220).optional().default(""),
  category: z.string().trim().min(2).max(80).default("Engineering"),
  tags: z.array(z.string().trim().min(1).max(50)).default([]),
  authorName: z.string().trim().max(120).default("Salman Nizam"),
  status: z.enum(["draft", "published"]).default("draft"),
  featured: z.boolean().default(false),
  publishedAt: z.string().nullable().optional(),
  seoTitle: z.string().trim().max(180).optional().default(""),
  seoDescription: z.string().trim().max(320).optional().default(""),
  ogImage: optionalUrl.default(""),
});

export const settingsSchema = z.object({
  siteName: z.string().trim().min(2).max(120),
  canonicalUrl: z.string().trim().url().max(200),
  defaultSeoTitle: z.string().trim().min(5).max(180),
  defaultSeoDescription: z.string().trim().min(10).max(340),
  defaultOgImage: optionalUrl.default("/opengraph-image"),
  twitterHandle: z.string().trim().max(80).optional().default(""),
  googleSiteVerification: z.string().trim().max(200).optional().default(""),
  gaMeasurementId: z.string().trim().max(60).optional().default(""),
  robotsIndex: z.boolean().default(true),
  footerTagline: z.string().trim().max(320).optional().default(""),
  contactResponseTime: z.string().trim().max(160).optional().default(""),
});
