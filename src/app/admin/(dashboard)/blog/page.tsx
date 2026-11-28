import { connectDB } from "@/lib/db";
import { BlogPost } from "@/models/BlogPost";
import { BlogManager } from "@/components/admin/BlogManager";
import type { BlogPostDTO } from "@/lib/defaults";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  await connectDB();
  const docs = await BlogPost.find().sort({ updatedAt: -1 }).lean();
  const posts: BlogPostDTO[] = docs.map((d) => ({
    id: String(d._id),
    title: d.title,
    slug: d.slug,
    excerpt: d.excerpt || "",
    content: d.content || "",
    coverImage: d.coverImage || "",
    coverAlt: d.coverAlt || "",
    category: d.category || "Engineering",
    tags: d.tags || [],
    authorName: d.authorName || "Salman Nizam",
    readingTimeMinutes: d.readingTimeMinutes || 1,
    status: d.status === "published" ? "published" : "draft",
    featured: Boolean(d.featured),
    publishedAt: d.publishedAt ? new Date(d.publishedAt).toISOString() : null,
    seoTitle: d.seoTitle || "",
    seoDescription: d.seoDescription || "",
    ogImage: d.ogImage || "",
    createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : undefined,
    updatedAt: d.updatedAt ? new Date(d.updatedAt).toISOString() : undefined,
  }));

  return <BlogManager initialPosts={posts} />;
}
