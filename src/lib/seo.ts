import type { Metadata } from "next";
import type {
  BlogPostDTO,
  GalleryImageDTO,
  ProfileDTO,
  ProjectDTO,
  SettingsDTO,
} from "@/lib/defaults";

export function absoluteUrl(pathOrUrl: string, canonicalBase = "https://salmannizam.in"): string {
  const base = canonicalBase.replace(/\/+$/, "").replace(/^https?:\/\/www\./i, "https://");
  if (!pathOrUrl) return base;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) return pathOrUrl;
  return `${base}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export function buildSameAsList(profile: ProfileDTO): string[] {
  const links: string[] = [];
  if (profile.socialLinks.linkedin) links.push(profile.socialLinks.linkedin);
  if (profile.socialLinks.github) links.push(profile.socialLinks.github);
  if (profile.socialLinks.medium) links.push(profile.socialLinks.medium);
  if (profile.socialLinks.coderlalaTeam) links.push(profile.socialLinks.coderlalaTeam);
  if (profile.socialLinks.coderlala) links.push(profile.socialLinks.coderlala);
  if (profile.showInstagramPublicly && profile.socialLinks.instagram) {
    links.push(profile.socialLinks.instagram);
  }
  if (profile.showTwitterPublicly && profile.socialLinks.twitter) {
    links.push(profile.socialLinks.twitter);
  }
  return Array.from(new Set(links));
}

export function buildPageMetadata(params: {
  title: string;
  description: string;
  path: string;
  settings: SettingsDTO;
  ogImage?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  exactTitle?: boolean;
  keywords?: string[];
}): Metadata {
  const base = params.settings.canonicalUrl || "https://salmannizam.in";
  const url = absoluteUrl(params.path, base);
  const imageUrl = absoluteUrl(
    params.ogImage || params.settings.defaultOgImage || "/opengraph-image",
    base
  );

  const hasBrandName = /salman nizam/i.test(params.title);

  return {
    title: params.exactTitle || hasBrandName ? { absolute: params.title } : params.title,
    description: params.description,
    ...(params.keywords && params.keywords.length > 0 ? { keywords: params.keywords } : {}),
    alternates: {
      canonical: url,
    },
    robots:
      params.noIndex || !params.settings.robotsIndex
        ? { index: false, follow: false }
        : {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-image-preview": "large",
              "max-snippet": -1,
              "max-video-preview": -1,
            },
          },
    openGraph: {
      title: params.title,
      description: params.description,
      url,
      siteName: params.settings.siteName || "Salman Nizam",
      locale: "en_IN",
      type: params.type || "website",
      ...(params.publishedTime ? { publishedTime: params.publishedTime } : {}),
      ...(params.modifiedTime ? { modifiedTime: params.modifiedTime } : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: params.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
      images: [imageUrl],
      ...(params.settings.twitterHandle ? { creator: params.settings.twitterHandle } : {}),
    },
  };
}

export function buildPersonSchema(profile: ProfileDTO, settings: SettingsDTO) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${base}/#person`,
    name: profile.fullName,
    url: base,
    image: absoluteUrl(profile.portraitUrl, base),
    jobTitle: profile.professionalTitle,
    description: profile.shortBio,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    worksFor: {
      "@type": "Organization",
      "@id": "https://coderlala.com/#organization",
      name: "CoderLala Technologies Private Limited",
      url: profile.socialLinks.coderlala || "https://coderlala.com",
    },
    knowsAbout: [
      "Software Architecture",
      "Full-Stack Development",
      "Backend Engineering",
      "Cloud & DevOps Engineering",
      "Microservices Architecture",
      "SaaS Product Development",
      "Next.js",
      "NestJS",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "AWS",
      "Docker",
      "Kubernetes",
    ],
    sameAs: buildSameAsList(profile),
  };
}

export function buildWebSiteSchema(settings: SettingsDTO) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: settings.siteName || "Salman Nizam",
    url: base,
    description: settings.defaultSeoDescription,
    publisher: {
      "@id": `${base}/#person`,
    },
    inLanguage: "en-IN",
  };
}

export function buildOrganizationSchema(profile: ProfileDTO) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://coderlala.com/#organization",
    name: "CoderLala Technologies Private Limited",
    url: profile.socialLinks.coderlala || "https://coderlala.com",
    founder: {
      "@type": "Person",
      name: profile.fullName,
      url: "https://salmannizam.in",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
  };
}

export function buildProfilePageSchema(profile: ProfileDTO, settings: SettingsDTO) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${base}/about`,
    name: `About ${profile.fullName}`,
    description: profile.shortBio,
    mainEntity: buildPersonSchema(profile, settings),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[],
  canonicalBase = "https://salmannizam.in"
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path, canonicalBase),
    })),
  };
}

export function buildProjectSchema(
  project: ProjectDTO,
  profile: ProfileDTO,
  settings: SettingsDTO
) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  const isOpenSource = Boolean(project.githubUrl);

  return {
    "@context": "https://schema.org",
    "@type": isOpenSource ? "SoftwareSourceCode" : "SoftwareApplication",
    name: project.title,
    description: project.description,
    url: absoluteUrl(`/projects/${project.slug}`, base),
    ...(project.coverImage ? { image: absoluteUrl(project.coverImage, base) } : {}),
    ...(isOpenSource ? { codeRepository: project.githubUrl } : {}),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
    applicationCategory: project.category,
    keywords: project.technologies.join(", "),
    author: {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: profile.fullName,
      url: base,
    },
  };
}

export function buildBlogPostingSchema(
  post: BlogPostDTO,
  profile: ProfileDTO,
  settings: SettingsDTO
) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  const url = absoluteUrl(`/blog/${post.slug}`, base);
  const image = absoluteUrl(
    post.ogImage || post.coverImage || settings.defaultOgImage || "/opengraph-image",
    base
  );

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: post.authorName || profile.fullName,
      url: base,
    },
    publisher: {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: profile.fullName,
      url: base,
    },
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt || post.publishedAt || post.createdAt,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en-IN",
  };
}

export function buildGallerySchema(
  images: GalleryImageDTO[],
  profile: ProfileDTO,
  settings: SettingsDTO
) {
  const base = settings.canonicalUrl || "https://salmannizam.in";
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${profile.fullName} — Personal Gallery`,
    url: absoluteUrl("/gallery", base),
    creator: {
      "@type": "Person",
      "@id": `${base}/#person`,
      name: profile.fullName,
    },
    associatedMedia: images.slice(0, 24).map((img) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(img.imageUrl, base),
      thumbnailUrl: absoluteUrl(img.thumbnailUrl || img.imageUrl, base),
      name: img.title,
      caption: img.caption || img.altText || img.title,
      width: img.width,
      height: img.height,
    })),
  };
}
