import type { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { FaqsAccordionClient } from "@/components/sections/FaqsAccordionClient";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Holistic Health Curative in Abbottabad — appointments via WhatsApp, active services, equipment verification, and clinic details.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Frequently Asked Questions"
        title="Answers with"
        italicWord="clarity & honesty."
        description="Explore common questions about Holistic Health Curative, WhatsApp appointment coordination, active services, and clinic facilities."
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="bg-ivory/[0.76] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <FaqsAccordionClient />

          {/* Direct Question Fallback Box */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-gold/30 bg-clean-white p-7 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory text-botanical">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-editorial text-2xl font-medium text-forest">
                  Have a specific clinic question?
                </h2>
                <p className="mt-1 text-sm text-charcoal/80">
                  We avoid publishing unverified clinical answers online. Message
                  our clinic desk directly on WhatsApp for personal assistance.
                </p>
              </div>
            </div>

            <WhatsAppButton
              message={whatsappMessages.general}
              label="Ask on WhatsApp"
              variant="primary"
              size="md"
              className="shrink-0"
            />
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

