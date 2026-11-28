import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Camera, Clock } from "lucide-react";
import type { BlogPostDTO, GalleryImageDTO } from "@/lib/defaults";
import { formatDate } from "@/lib/utils";
import {
  ImageCurtainReveal,
  Magnetic,
  MaskedLine,
  Reveal,
} from "@/components/motion/MotionPrimitives";

export function GalleryPreviewSection({
  images,
  totalCount,
}: {
  images: GalleryImageDTO[];
  totalCount: number;
}) {
  return (
    <section className="bg-obsidian text-ink-light border-b border-border-dark surface-grain">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-14 border-b border-border-dark">
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>06</span>
              <span className="w-10 h-[1px] bg-copper/45" />
              <span>Personal Gallery</span>
            </div>
            <MaskedLine>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light">
                Moments beyond{" "}
                <span className="font-editorial italic font-normal text-copper-light">
                  the codebase.
                </span>
              </h2>
            </MaskedLine>
          </div>

          <Magnetic strength={0.18}>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border-dark bg-surface text-xs font-mono uppercase tracking-[0.14em] text-ink-light hover:border-copper hover:text-copper-light transition-all duration-300"
            >
              <span>
                {totalCount > 0 ? `Open Archive (${totalCount})` : "Explore Archive"}
              </span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
        </div>

        {images.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {images.slice(0, 5).map((img, idx) => {
              const spanClass =
                idx === 0
                  ? "lg:col-span-6 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[460px]"
                  : "lg:col-span-3 aspect-[4/3]";
              return (
                <ImageCurtainReveal key={img.id} delay={idx * 0.06} className={spanClass}>
                  <Link
                    href="/gallery"
                    className="group relative block w-full h-full rounded-xl overflow-hidden border border-border-dark bg-surface"
                  >
                    <Image
                      src={img.thumbnailUrl || img.imageUrl}
                      alt={img.altText || img.title}
                      fill
                      sizes={
                        idx === 0
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 50vw, 25vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-transparent to-transparent opacity-75 group-hover:opacity-95 transition-opacity" />
                    <div className="absolute bottom-0 inset-x-0 p-5 text-ink-light translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-copper-light">
                        {img.albumName}
                      </p>
                      <p className="font-display text-base font-medium mt-0.5 line-clamp-1">
                        {img.title}
                      </p>
                    </div>
                  </Link>
                </ImageCurtainReveal>
              );
            })}
          </div>
        ) : (
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <Link
                href="/gallery"
                className="lg:col-span-5 group rounded-2xl border border-border-dark bg-surface text-ink-light p-8 sm:p-10 flex flex-col justify-between min-h-[290px] relative overflow-hidden hover:border-copper/60 transition-colors"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-18 blur-3xl"
                  style={{ background: "radial-gradient(circle, #D99B58 0%, transparent 70%)" }}
                />
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-copper">
                  <span>Visual Archive · 35MM</span>
                  <Camera className="w-4 h-4" />
                </div>
                <div className="space-y-3 pt-10">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-ink-light">
                    Curated photography studio{" "}
                    <span className="font-editorial italic font-normal text-copper-light">
                      awaiting first roll.
                    </span>
                  </h3>
                  <p className="text-sm text-ink-light-muted leading-relaxed">
                    Zero stock or fabricated photos. Real frames across work, conferences, and
                    travel publish directly from the Admin Gallery Studio.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-copper-light pt-6">
                  <span>Visit Gallery</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>

              <div className="lg:col-span-7 divide-y divide-border-dark border-y border-border-dark flex flex-col justify-between">
                {[
                  {
                    index: "ALBUM 01",
                    title: "Work & Leadership",
                    note: "Building CoderLala Technologies, architectural whiteboarding, and shipping milestones.",
                  },
                  {
                    index: "ALBUM 02",
                    title: "Events & Speaking",
                    note: "Engineering meetups, technical workshops, and community dialogues.",
                  },
                  {
                    index: "ALBUM 03",
                    title: "Personal & Travel",
                    note: "Unscripted photographs beyond the terminal.",
                  },
                ].map((album) => (
                  <Link
                    key={album.index}
                    href="/gallery"
                    className="group py-6 px-3 rounded-lg flex items-center justify-between gap-6 hover:bg-charcoal/85 transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper">
                        {album.index} · Placeholder
                      </span>
                      <h3 className="font-display text-xl font-semibold text-ink-light group-hover:text-copper-light transition-colors">
                        {album.title}
                      </h3>
                      <p className="text-sm text-ink-light-muted">{album.note}</p>
                    </div>
                    <span className="w-10 h-10 rounded-full border border-border-dark bg-surface text-ink-light flex items-center justify-center shrink-0 group-hover:bg-copper group-hover:text-obsidian group-hover:border-copper transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function LatestArticlesSection({ posts }: { posts: BlogPostDTO[] }) {
  return (
    <section className="bg-charcoal text-ink-light border-b border-border-dark">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-border-dark">
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-copper">
              <span>07</span>
              <span className="w-10 h-[1px] bg-copper/50" />
              <span>Journal &amp; Dispatches</span>
            </div>
            <MaskedLine>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink-light">
                Technical writing on{" "}
                <span className="font-editorial italic font-normal text-copper-light">
                  architecture &amp; scale.
                </span>
              </h2>
            </MaskedLine>
          </div>

          <Magnetic strength={0.18}>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-border-dark bg-surface text-xs font-mono uppercase tracking-[0.14em] text-ink-light hover:border-copper hover:text-copper-light transition-colors"
            >
              <span>All Articles</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
        </div>

        {posts.length > 0 ? (
          <div className="divide-y divide-border-dark border-b border-border-dark">
            {posts.slice(0, 3).map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.05}>
                <article className="group py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center hover:pl-2 transition-all duration-300">
                  <div className="md:col-span-3 flex flex-wrap items-center gap-3 font-mono text-xs text-ink-light-muted">
                    <span className="text-copper">{post.category}</span>
                    <span>·</span>
                    <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                  </div>

                  <div className="md:col-span-7 space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink-light group-hover:text-copper-light transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    {post.excerpt ? (
                      <p className="text-sm text-ink-light-muted leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    ) : null}
                  </div>

                  <div className="md:col-span-2 flex md:justify-end items-center gap-3 font-mono text-xs text-ink-light-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-teal-tech" />
                      {post.readingTimeMinutes} min
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      aria-label={`Read ${post.title}`}
                      className="w-9 h-9 rounded-full border border-border-dark bg-surface flex items-center justify-center text-ink-light group-hover:border-copper group-hover:bg-copper group-hover:text-obsidian transition-all"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-teal-tech">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Editorial Engine Live</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink-light leading-snug">
                  Deep engineering breakdowns and founder essays are being prepared.
                </h3>
                <p className="text-sm sm:text-base text-ink-light-muted leading-relaxed max-w-2xl">
                  Upcoming dispatches explore NestJS microservices, MongoDB indexing under high
                  concurrency, Docker &amp; AWS production workflows, Next.js SEO architecture, and
                  notes from scaling CoderLala Technologies.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
                {[
                  "NestJS Microservices",
                  "MongoDB Optimization",
                  "AWS & Docker DevOps",
                  "Next.js SEO",
                  "SaaS Architecture",
                ].map((topic) => (
                  <span
                    key={topic}
                    className="px-3.5 py-2 rounded-full border border-border-dark bg-surface font-mono text-xs text-ink-light/85"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
