import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Info, Sparkles } from "lucide-react";
import { servicesData } from "@/data/services";
import { practitioners } from "@/data/doctors";
import { equipmentData } from "@/data/equipment";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { SiteImage } from "@/components/images/SiteImage";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { FadeUp } from "@/components/animations/RevealText";

export function generateStaticParams() {
  return servicesData.map((srv) => ({ slug: srv.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.name,
    description: `${service.shortDescription} Enquire via WhatsApp with Holistic Health Curative in Abbottabad.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const associatedPractitioners = practitioners.filter((p) =>
    service.practitionerIds.includes(p.id)
  );
  const associatedEquipment = equipmentData.filter((eq) =>
    service.equipmentSlugs.includes(eq.slug)
  );
  const relatedServices = servicesData.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  return (
    <>
      <PageHeaderBanner
        eyebrow={service.category}
        title={service.name}
        description={service.tagline}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      <section className="bg-ivory/[0.76] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Image Column */}
            <div className="lg:col-span-5">
              <ClipImageReveal className="rounded-3xl border border-gold/30 shadow-[0_24px_60px_-20px_rgba(23,55,4,0.2)]">
                <SiteImage
                  src={service.image}
                  alt={service.imageAlt}
                  aspect="tall"
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </ClipImageReveal>

              {/* WhatsApp Direct Box */}
              <div className="mt-6 rounded-2xl border border-gold/30 bg-forest p-6 text-ivory">
                <p className="eyebrow-label text-gold-light">
                  Direct WhatsApp Desk
                </p>
                <p className="mt-2 font-editorial text-2xl">
                  Interested in {service.name}?
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ivory/75">
                  Confirm active scheduling, practitioner consultation timings,
                  and session preparation directly with our Abbottabad team.
                </p>
                <div className="mt-5">
                  <WhatsAppButton
                    message={whatsappMessages.service(service.name)}
                    label={`Enquire About ${service.shortTitle}`}
                    variant="gold"
                    size="md"
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Right Editorial Narrative Column */}
            <div className="lg:col-span-7">
              <FadeUp>
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-clean-white px-4 py-1.5 text-[11px] font-medium text-botanical">
                  <Info className="h-3.5 w-3.5" />
                  <span>{service.availabilityStatus}</span>
                </div>

                <h2 className="mt-5 font-editorial text-3xl font-normal leading-snug text-forest sm:text-4xl">
                  {service.introduction}
                </h2>

                <div className="mt-5 space-y-4 text-base leading-relaxed text-charcoal/85">
                  {service.description.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Highlights */}
                <div className="mt-8 rounded-2xl border border-gold/25 bg-clean-white p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                    <Sparkles className="h-4 w-4 text-botanical" />
                    <span>Approach Highlights</span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {service.approachHighlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-3 text-sm text-charcoal/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-botanical" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Associated Practitioners */}
                {associatedPractitioners.length > 0 && (
                  <div className="mt-10">
                    <h3 className="font-editorial text-2xl font-medium text-forest">
                      Practitioner Information
                    </h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {associatedPractitioners.map((partner) => (
                        <Link
                          key={partner.id}
                          href={`/doctors#${partner.slug}`}
                          className="flex items-center gap-4 rounded-2xl border border-gold/25 bg-clean-white p-4 transition-colors hover:border-botanical"
                        >
                          <SiteImage
                            src={partner.image}
                            alt={partner.imageAlt}
                            aspect="square"
                            className="h-16 w-16 shrink-0 rounded-xl"
                          />
                          <div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-botanical">
                              {partner.roleLabel}
                            </span>
                            <p className="mt-0.5 font-editorial text-lg font-medium text-forest">
                              {partner.fullName}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Associated Equipment */}
                {associatedEquipment.length > 0 && (
                  <div className="mt-10">
                    <h3 className="font-editorial text-2xl font-medium text-forest">
                      Supportive Clinic Equipment
                    </h3>
                    <p className="mt-1 text-xs text-warm-grey">
                      Usage and active availability subject to clinic confirmation.
                    </p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {associatedEquipment.map((eq) => (
                        <Link
                          key={eq.slug}
                          href="/equipment"
                          className="flex items-center gap-4 rounded-2xl border border-gold/25 bg-clean-white p-4 transition-colors hover:border-botanical"
                        >
                          <SiteImage
                            src={eq.image}
                            alt={eq.imageAlt}
                            aspect="square"
                            className="h-16 w-16 shrink-0 rounded-xl"
                          />
                          <div>
                            <p className="font-editorial text-lg font-medium text-forest">
                              {eq.name}
                            </p>
                            <p className="text-xs text-warm-grey">
                              {eq.category}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Service FAQs */}
                {service.faqs.length > 0 && (
                  <div className="mt-10">
                    <h3 className="font-editorial text-2xl font-medium text-forest">
                      Frequently Asked Questions
                    </h3>
                    <div className="mt-4 space-y-3">
                      {service.faqs.map((faq) => (
                        <div
                          key={faq.question}
                          className="rounded-2xl border border-gold/25 bg-clean-white p-5"
                        >
                          <h4 className="font-medium text-forest">
                            {faq.question}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </FadeUp>
            </div>
          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="mt-20 border-t border-gold/25 pt-16">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow-label text-botanical">Continue Exploring</p>
                  <h2 className="mt-2 font-editorial text-3xl font-normal text-forest sm:text-4xl">
                    Complementary Disciplines
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-botanical hover:text-forest"
                >
                  View All Services →
                </Link>
              </div>
              <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {relatedServices.map((rel, idx) => (
                  <ServiceCard key={rel.slug} service={rel} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <FinalCTASection
        whatsappMessage={whatsappMessages.service(service.name)}
      />
    </>
  );
}

