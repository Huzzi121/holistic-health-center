import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { articlesData } from "@/data/articles";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { SiteImage } from "@/components/images/SiteImage";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { FadeUp } from "@/components/animations/RevealText";

export function generateStaticParams() {
  return articlesData.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function HealthArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = articlesData.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  return (
    <>
      <PageHeaderBanner
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Health Library", href: "/health-library" },
          { label: article.title },
        ]}
      />

      <article className="bg-ivory/[0.76] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/health-library"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Health Library</span>
            </Link>

            <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.14em] text-warm-grey">
              <span className="inline-flex items-center gap-1.5 text-botanical">
                <BookOpen className="h-3.5 w-3.5" />
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
            </div>
          </div>

          <div className="mt-8">
            <ClipImageReveal className="rounded-3xl border border-gold/25 shadow-[0_24px_60px_-20px_rgba(23,55,4,0.18)]">
              <SiteImage
                src={article.image}
                alt={article.imageAlt}
                aspect="wide"
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </ClipImageReveal>
          </div>

          {/* Key Educational Takeaways */}
          <FadeUp className="mt-10 rounded-3xl border border-gold/30 bg-clean-white p-7 sm:p-9">
            <p className="eyebrow-label text-botanical">Key Educational Takeaways</p>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-charcoal/85 sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </FadeUp>

          {/* Article Body Sections */}
          <div className="mt-12 space-y-10">
            {article.sections.map((section) => (
              <FadeUp key={section.heading}>
                <h2 className="font-editorial text-3xl font-medium text-forest sm:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-charcoal/85 sm:text-lg">
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Medical Disclaimer Box */}
          <div className="mt-12 rounded-2xl border border-gold/35 bg-cream/70 p-6">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-botanical" />
              <div className="text-xs leading-relaxed text-charcoal/85 sm:text-sm">
                <p className="font-semibold uppercase tracking-[0.14em] text-forest">
                  Important Educational Disclaimer
                </p>
                <p className="mt-1.5">
                  This article is published solely for educational wellness
                  awareness and does not diagnose, treat, prescribe, or guarantee
                  clinical outcomes. Always consult qualified medical professionals
                  for clinical diagnosis or urgent care.
                </p>
              </div>
            </div>
          </div>

          {/* Contextual WhatsApp Consultation Prompt */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl bg-forest p-8 text-ivory sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow-label text-gold-light">
                Personalized Discussion
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl">
                Questions about supportive lifestyle care?
              </h3>
              <p className="mt-1.5 text-sm text-ivory/75">
                Reach out to Holistic Health Curative via WhatsApp to enquire
                about an individual consultation.
              </p>
            </div>
            <WhatsAppButton
              message={whatsappMessages.article(article.title)}
              label="Ask via WhatsApp"
              variant="gold"
              size="md"
              className="shrink-0"
            />
          </div>

          {/* Related Guides */}
          {relatedArticles.length > 0 && (
            <div className="mt-20 border-t border-gold/25 pt-14">
              <p className="eyebrow-label text-botanical">Continue Reading</p>
              <h2 className="mt-2 font-editorial text-3xl font-normal text-forest sm:text-4xl">
                Related Educational Guides
              </h2>
              <div className="mt-8 grid gap-7 md:grid-cols-2">
                {relatedArticles.map((rel) => (
                  <ArticleCard key={rel.slug} article={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <FinalCTASection />
    </>
  );
}

