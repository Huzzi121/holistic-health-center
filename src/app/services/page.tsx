import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { ServicesCatalogClient } from "@/components/sections/ServicesCatalogClient";

export const metadata: Metadata = {
  title: "Services & Disciplines",
  description:
    "Explore Holistic Health Curative's wellness pillars and complementary therapies in Abbottabad — Homeopathy, Nutrition, TCM, Acupuncture, Beauty & Therapy, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Wellness Disciplines"
        title="Thoughtful therapies,"
        italicWord="naturally integrated."
        description="Explore our core pillars alongside complementary modalities mentioned in Holistic Health Curative reference materials."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* Active Availability Notice */}
      <section className="border-b border-gold/25 bg-cream/[0.72] py-5">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 text-xs leading-relaxed text-charcoal/85 sm:items-center sm:px-8 lg:px-10">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-botanical sm:mt-0" />
          <p>
            <strong className="font-semibold text-forest">
              Service Confirmation Notice:
            </strong>{" "}
            Disciplines below reflect both core clinic pillars and therapies
            referenced in supplied clinic materials. Active scheduling and
            practitioner availability should always be confirmed directly via
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-ivory/[0.76] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <ServicesCatalogClient />
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

