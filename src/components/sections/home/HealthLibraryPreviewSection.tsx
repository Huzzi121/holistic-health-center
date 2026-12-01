import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { featuredHomeArticles, healthCategories } from "@/data/articles";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { FadeUp } from "@/components/animations/RevealText";

export function HealthLibraryPreviewSection() {
  return (
    <section className="relative overflow-hidden bg-forest/[0.84] py-20 text-ivory sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeUp className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-gold-light">
              <BookOpen className="h-4 w-4" />
              <span className="eyebrow-label">Health Library</span>
            </div>
            <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-ivory sm:text-5xl">
              Wellness{" "}
              <em className="italic text-gold-light">education &amp; guides</em>
            </h2>
            <p className="mt-3 text-sm text-ivory/75 sm:text-base">
              Educational wellness reading — not medical advice or diagnosis.
            </p>
          </div>

          <Link
            href="/health-library"
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-ivory/35 bg-forest-deep/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory transition-all duration-300 hover:border-gold-light hover:bg-ivory hover:text-forest lg:self-auto"
          >
            <span>Browse Library</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        {/* Category Pills */}
        <FadeUp delay={0.08} className="mt-7 flex flex-wrap gap-2">
          {healthCategories.map((cat) => (
            <Link
              key={cat}
              href={`/health-library?category=${encodeURIComponent(cat)}`}
              className="rounded-full border border-gold/35 bg-forest-deep/55 px-4 py-1.5 text-xs font-medium text-ivory/90 transition-all duration-300 hover:border-gold-light hover:bg-gold hover:text-forest-deep"
            >
              {cat}
            </Link>
          ))}
        </FadeUp>

        {/* Featured 3 Articles — Compact on Homepage */}
        <div className="mt-9 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredHomeArticles.map((article, idx) => (
            <ArticleCard
              key={article.slug}
              article={article}
              index={idx}
              compact
            />
          ))}
        </div>
      </div>
    </section>
  );
}
