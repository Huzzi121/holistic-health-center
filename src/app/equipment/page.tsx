import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { equipmentData } from "@/data/equipment";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { SiteImage } from "@/components/images/SiteImage";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { FadeUp } from "@/components/animations/RevealText";

export const metadata: Metadata = {
  title: "Equipment & Facilities",
  description:
    "Explore Holistic Health Curative's wellness suites and therapy equipment references — Jade Stone Massage Bed, Massage Chair, Facial RF Probe, and more.",
};

export default function EquipmentPage() {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Sanctuary Facilities"
        title="Clinic equipment &"
        italicWord="restorative suites."
        description="A curated showcase of wellness and therapy equipment referenced in Holistic Health Curative documentation."
        breadcrumbs={[{ label: "Equipment & Facilities" }]}
      />

      {/* Transparent Equipment Verification Banner */}
      <section className="border-b border-gold/25 bg-cream/[0.72] py-5">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 text-xs leading-relaxed text-charcoal/85 sm:items-center sm:px-8 lg:px-10">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-botanical sm:mt-0" />
          <p>
            <strong className="font-semibold text-forest">
              Availability Verification:
            </strong>{" "}
            Items listed below reflect equipment documented in supplied clinic
            materials. Exact availability, operational status, and practitioner
            suitability should be confirmed directly via WhatsApp prior to your
            visit.
          </p>
        </div>
      </section>

      <section className="bg-ivory/[0.76] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-5 sm:px-8 lg:space-y-20 lg:px-10">
          {equipmentData.map((item, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={item.slug}
                id={item.slug}
                className="scroll-mt-28 rounded-[2rem] border border-gold/25 bg-clean-white p-6 shadow-[0_20px_50px_-24px_rgba(23,55,4,0.14)] sm:p-10"
              >
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                    <ClipImageReveal className="rounded-2xl border border-gold/25">
                      <SiteImage
                        src={item.image}
                        alt={item.imageAlt}
                        aspect="landscape"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                      />
                    </ClipImageReveal>
                  </div>

                  <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                    <FadeUp>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="eyebrow-label text-botanical">
                          {item.category}
                        </span>
                        <span className="font-editorial text-lg text-warm-grey">
                          0{idx + 1}
                        </span>
                      </div>

                      <h2 className="mt-3 font-editorial text-3xl font-medium text-forest sm:text-4xl">
                        {item.name}
                      </h2>

                      <p className="mt-2 inline-block rounded-full border border-gold/30 bg-ivory px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-warm-grey">
                        {item.availabilityNote}
                      </p>

                      <p className="mt-5 text-base leading-relaxed text-charcoal/85">
                        {item.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {item.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-sm text-charcoal/80"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 border-t border-cream pt-6">
                        <WhatsAppButton
                          message={whatsappMessages.equipment(item.name)}
                          label="Confirm Availability on WhatsApp"
                          variant="outline"
                          size="sm"
                        />
                      </div>
                    </FadeUp>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

