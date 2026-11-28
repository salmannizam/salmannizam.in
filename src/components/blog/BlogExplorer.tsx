"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Search, Star, X } from "lucide-react";
import type { BlogPostDTO } from "@/lib/defaults";
import { cn, formatDate } from "@/lib/utils";

export function BlogExplorer({ posts }: { posts: BlogPostDTO[] }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const post of posts) {
      if (post.category) set.add(post.category);
    }
    return ["All", ...Array.from(set)];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const catOk = selectedCategory === "All" || post.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, search, selectedCategory]);

  if (posts.length === 0) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-copper">
            <BookOpen className="w-4 h-4" />
            <span>Editorial Journal Ready</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-light leading-[1.12]">
            First technical dispatches are currently{" "}
            <span className="font-editorial italic font-normal text-copper-light">in progress.</span>
          </h2>
          <p className="text-base text-ink-light-muted leading-[1.82] max-w-2xl">
            Articles publish directly from the Blog Studio once ready — drafts stay completely
            private. Planned essays explore real-world NestJS microservices, MongoDB indexing
            under load, AWS/Docker DevOps engineering, Next.js SEO architecture, and founder notes
            from building CoderLala Technologies.
          </p>
        </div>

        <div className="lg:col-span-5 divide-y divide-border-dark border-y border-border-dark">
          {[
            { num: "01", topic: "Backend Architecture & NestJS Microservices" },
            { num: "02", topic: "MongoDB & Redis Performance Engineering" },
            { num: "03", topic: "AWS, Docker & Kubernetes DevOps Practices" },
            { num: "04", topic: "Next.js App Router & Technical SEO" },
            { num: "05", topic: "Building Products at CoderLala Technologies" },
          ].map((item) => (
            <div key={item.num} className="py-4 flex items-baseline gap-4">
              <span className="font-editorial italic text-xl text-copper-light">{item.num}</span>
              <span className="font-display font-medium text-base text-ink-light">{item.topic}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const featured =
    selectedCategory === "All" && !search.trim()
      ? filtered.find((p) => p.featured) || filtered[0]
      : null;
  const remaining = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  return (
    <div className="space-y-14">
      {/* Category Pills + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border-dark">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter blog categories">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors cursor-pointer",
                  active
                    ? "text-obsidian font-semibold"
                    : "border border-border-dark bg-surface text-ink-light-muted hover:border-copper/60 hover:text-ink-light"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="blog-cat-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-copper"
                  />
                ) : null}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-ink-light-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, tags..."
            aria-label="Search blog articles"
            className="w-full pl-11 pr-9 py-2.5 rounded-full border border-border-dark bg-surface text-sm text-ink-light placeholder:text-ink-light-muted/65 focus:outline-none focus:border-copper"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-light-muted hover:text-ink-light cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Featured Magazine Spotlight */}
      {featured ? (
        <article className="group rounded-2xl border border-border-dark bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-copper/55 transition-colors">
          {featured.coverImage ? (
            <Link
              href={`/blog/${featured.slug}`}
              className="lg:col-span-6 relative min-h-[260px] lg:min-h-[360px] bg-obsidian block overflow-hidden"
            >
              <Image
                src={featured.coverImage}
                alt={featured.coverAlt || featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </Link>
          ) : null}

          <div
            className={cn(
              "p-8 sm:p-11 flex flex-col justify-between gap-6",
              featured.coverImage ? "lg:col-span-6" : "lg:col-span-12"
            )}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
                {featured.featured ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-copper/35 bg-copper/15 text-copper-light">
                    <Star className="w-3 h-3 fill-current" />
                    Featured
                  </span>
                ) : null}
                <span className="text-copper">{featured.category}</span>
                <span className="text-border-dark">·</span>
                <span className="text-ink-light-muted">
                  {formatDate(featured.publishedAt || featured.createdAt)}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-ink-light group-hover:text-copper-light transition-colors leading-[1.12]">
                <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>

              {featured.excerpt ? (
                <p className="text-base text-ink-light-muted leading-relaxed">{featured.excerpt}</p>
              ) : null}
            </div>

            <div className="flex items-center justify-between pt-5 border-t border-border-dark">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-light-muted">
                <Clock className="w-3.5 h-3.5 text-teal-tech" />
                {featured.readingTimeMinutes} min read
              </span>
              <Link
                href={`/blog/${featured.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-copper-light hover:text-ink-light transition-colors"
              >
                <span>Read Dispatch</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      ) : null}

      {/* Editorial Typographic Article Index */}
      {remaining.length > 0 ? (
        <div className="divide-y divide-border-dark border-y border-border-dark">
          {remaining.map((post) => (
            <article
              key={post.id}
              className="group py-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-center hover:pl-2 transition-all duration-300"
            >
              <div className="md:col-span-3 space-y-1 font-mono text-xs">
                <span className="block uppercase tracking-[0.14em] text-copper">
                  {post.category}
                </span>
                <span className="block text-ink-light-muted">
                  {formatDate(post.publishedAt || post.createdAt)}
                </span>
              </div>

              <div className="md:col-span-7 space-y-2">
                <h3 className="font-display text-2xl font-semibold text-ink-light group-hover:text-copper-light transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                {post.excerpt ? (
                  <p className="text-sm text-ink-light-muted leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                ) : null}
              </div>

              <div className="md:col-span-2 flex md:justify-end items-center gap-3 font-mono text-xs text-ink-light-muted">
                <span>{post.readingTimeMinutes} min</span>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read ${post.title}`}
                  className="w-9 h-9 rounded-full border border-border-dark bg-surface text-ink-light flex items-center justify-center group-hover:bg-copper group-hover:text-obsidian group-hover:border-copper transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : !featured ? (
        <div className="p-12 rounded-2xl border border-border-dark bg-surface text-center space-y-2">
          <p className="font-display font-medium text-lg text-ink-light">No matching articles</p>
          <p className="text-sm text-ink-light-muted">
            Try clearing your search query or choosing another category.
          </p>
        </div>
      ) : null}
    </div>
  );
}
