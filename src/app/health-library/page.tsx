import { Suspense } from "react";
import type { Metadata } from "next";
import { BookOpenCheck } from "lucide-react";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { HealthLibraryClient } from "@/components/sections/HealthLibraryClient";

export const metadata: Metadata = {
  title: "Health Library",
  description:
    "Educational wellness guides on digestive health, joint mobility, nutrition, sleep hygiene, and stress resilience curated by Holistic Health Curative.",
};

export default function HealthLibraryPage() {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Wellness Education"
        title="The Holistic"
        italicWord="Health Library."
        description="Accessible educational guides across digestive rhythm, pain and mobility awareness, restorative sleep, and mindful nutrition."
        breadcrumbs={[{ label: "Health Library" }]}
      />

      {/* Strict Educational Disclaimer */}
      <section className="border-b border-gold/25 bg-cream/[0.72] py-5">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 text-xs leading-relaxed text-charcoal/85 sm:items-center sm:px-8 lg:px-10">
          <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-botanical sm:mt-0" />
          <p>
            <strong className="font-semibold text-forest">
              Educational Resource Notice:
            </strong>{" "}
            Articles in this library provide general wellness education only.
            They do not constitute medical diagnosis, prescriptions, dosages,
            or guarantees of cure for any condition.
          </p>
        </div>
      </section>

      <section className="bg-ivory/[0.76] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Suspense
            fallback={
              <div className="rounded-3xl border border-gold/25 bg-clean-white p-10 text-center text-sm text-warm-grey">
                Loading Health Library guides...
              </div>
            }
          >
            <HealthLibraryClient />
          </Suspense>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

