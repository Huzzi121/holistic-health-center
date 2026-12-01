import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { HealthArticle } from "@/data/articles";
import { SiteImage } from "@/components/images/SiteImage";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { FadeUp } from "@/components/animations/RevealText";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: HealthArticle;
  index?: number;
  compact?: boolean;
  className?: string;
}

export function ArticleCard({
  article,
  index = 0,
  compact = false,
  className,
}: ArticleCardProps) {
  return (
    <FadeUp
      delay={Math.min((index % 3) * 0.06, 0.16)}
      className={cn("h-full", className)}
    >
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/20 bg-clean-white transition-all duration-500 hover:border-gold/55 hover:shadow-[0_22px_48px_-18px_rgba(23,55,4,0.16)]">
        <Link
          href={`/health-library/${article.slug}`}
          className="block overflow-hidden"
        >
          <ClipImageReveal delay={Math.min((index % 3) * 0.05, 0.15)}>
            <SiteImage
              src={article.image}
              alt={article.imageAlt}
              aspect="landscape"
              hoverZoom
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </ClipImageReveal>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em]">
              <span className="font-semibold text-botanical">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 text-warm-grey">
                <Clock className="h-3 w-3" />
                {article.readTime}
              </span>
            </div>

            <h3 className="mt-3 font-editorial text-2xl font-medium leading-snug text-forest transition-colors group-hover:text-botanical">
              <Link href={`/health-library/${article.slug}`}>
                {article.title}
              </Link>
            </h3>

            {!compact && (
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                {article.excerpt}
              </p>
            )}
          </div>

          <div className="mt-5 border-t border-cream pt-4">
            <Link
              href={`/health-library/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
            >
              <span>Read Guide</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}
