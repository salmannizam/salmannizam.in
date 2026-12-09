import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, Eye, Tag, User } from "lucide-react";
import {
  getBlogPostBySlug,
  getRelatedBlogPosts,
  getSiteProfile,
  getSiteSettings,
} from "@/lib/data";
import { getCurrentAdmin } from "@/lib/auth";
import { renderArticleMarkdown } from "@/lib/markdown";
import {
  absoluteUrl,
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  CursorGlowContainer,
  ImageCurtainReveal,
  JsonLdScript,
  MaskedLine,
} from "@/components/motion/MotionPrimitives";
import { ArticleToc, ShareButtons } from "@/components/blog/ArticleExtras";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}): Promise<Metadata> {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const isAdminPreview = sp.preview === "1" && Boolean(await getCurrentAdmin());
  const [post, settings] = await Promise.all([
    getBlogPostBySlug(slug, isAdminPreview),
    getSiteSettings(),
  ]);

  if (!post) return { title: "Article Not Found" };

  return buildPageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt || post.title,
    path: `/blog/${post.slug}`,
    settings,
    ogImage: post.ogImage || post.coverImage || settings.defaultOgImage,
    type: "article",
    publishedTime: post.publishedAt || undefined,
    modifiedTime: post.updatedAt || undefined,
    noIndex: post.status !== "published",
  });
}

export default async function BlogDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const isAdminPreview = sp.preview === "1" && Boolean(await getCurrentAdmin());

  const [post, profile, settings] = await Promise.all([
    getBlogPostBySlug(slug, isAdminPreview),
    getSiteProfile(),
    getSiteSettings(),
  ]);

  if (!post) notFound();

  const [{ html, headings }, related] = await Promise.all([
    Promise.resolve(renderArticleMarkdown(post.content)),
    getRelatedBlogPosts(post.id, post.category, 3),
  ]);

  const canonicalArticleUrl = absoluteUrl(`/blog/${post.slug}`, settings.canonicalUrl);
  const articleSchema = buildBlogPostingSchema(post, profile, settings);
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ],
    settings.canonicalUrl
  );

  return (
    <main>
      {post.status === "published" ? <JsonLdScript data={articleSchema} /> : null}
      <JsonLdScript data={breadcrumbSchema} />

      {post.status !== "published" ? (
        <div className="bg-copper text-obsidian px-4 py-2.5 text-center text-xs font-mono font-semibold flex items-center justify-center gap-2">
          <Eye className="w-4 h-4" />
          <span>DRAFT PREVIEW — Visible only while signed in as Administrator. Not indexed publicly.</span>
        </div>
      ) : null}

      {/* Editorial Article Header */}
      <section className="bg-obsidian text-ink-light surface-grain border-b border-border-dark">
        <CursorGlowContainer className="bg-arch-grid-dark">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-16 md:pt-16 md:pb-22 space-y-6">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Blog", href: "/blog" },
                { name: post.title },
              ]}
              theme="dark"
            />

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-copper">
              <span>{post.category}</span>
              <span aria-hidden="true" className="text-ink-light-muted/50">·</span>
              <span className="inline-flex items-center gap-1.5 text-ink-light-muted">
                <Clock className="w-3.5 h-3.5 text-teal-tech" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <MaskedLine immediate>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.035em] leading-[1.06]">
                {post.title}
              </h1>
            </MaskedLine>

            {post.excerpt ? (
              <p className="text-lg sm:text-xl text-ink-light-muted leading-relaxed max-w-3xl">
                {post.excerpt}
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-border-dark text-xs font-mono text-ink-light-muted">
              <span className="inline-flex items-center gap-2 text-ink-light">
                <User className="w-3.5 h-3.5 text-copper" />
                {post.authorName || profile.fullName}
              </span>
              {post.publishedAt ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-copper" />
                  Published {formatDate(post.publishedAt)}
                </span>
              ) : null}
              {post.updatedAt && post.publishedAt && post.updatedAt !== post.publishedAt ? (
                <span>Updated {formatDate(post.updatedAt)}</span>
              ) : null}
            </div>
          </div>
        </CursorGlowContainer>
      </section>

      {/* Long-Form Reader + Sticky TOC (Secondary #0E1117) */}
      <section className="bg-charcoal text-ink-light border-b border-border-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
          {post.coverImage ? (
            <ImageCurtainReveal immediate className="max-w-5xl mx-auto mb-14">
              <div className="relative aspect-[16/8.5] rounded-2xl overflow-hidden border border-border-dark bg-obsidian theme-shadow-lg">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt || post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
            </ImageCurtainReveal>
          ) : null}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
            <article className="lg:col-span-8 min-w-0">
              <div className="article-prose" dangerouslySetInnerHTML={{ __html: html }} />

              <div className="mt-16 pt-8 border-t border-border-dark space-y-6">
                {post.tags.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag className="w-4 h-4 text-copper mr-1" />
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1 rounded-full border border-border-dark bg-surface font-mono text-xs text-ink-light/90"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                <ShareButtons url={canonicalArticleUrl} title={post.title} />
              </div>

              <div className="mt-12 p-7 rounded-2xl border border-border-dark bg-surface flex flex-col sm:flex-row items-start gap-5">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border border-border-dark shrink-0">
                  <Image
                    src={profile.portraitUrl || "/images/salman-nizam-portrait.webp"}
                    alt={profile.fullName}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-copper">
                    Author
                  </p>
                  <p className="font-display font-semibold text-lg text-ink-light">
                    {profile.fullName}
                  </p>
                  <p className="text-xs font-mono text-ink-light-muted">
                    {profile.professionalTitle}
                  </p>
                  <p className="text-sm text-ink-light-muted leading-relaxed pt-1">
                    {profile.shortBio}
                  </p>
                </div>
              </div>
            </article>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <ArticleToc headings={headings} />
              <div className="p-6 rounded-2xl border border-border-dark bg-surface">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink-light hover:text-copper-light transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to All Articles</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="bg-obsidian text-ink-light surface-grain">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 space-y-8 relative z-10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group p-6 rounded-2xl border border-border-dark bg-surface hover:border-copper/60 transition-colors space-y-3"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-copper">
                    {item.category} · {item.readingTimeMinutes} min
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink-light group-hover:text-copper-light transition-colors">
                    {item.title}
                  </h3>
                  {item.excerpt ? (
                    <p className="text-sm text-ink-light-muted line-clamp-2">{item.excerpt}</p>
                  ) : null}
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
