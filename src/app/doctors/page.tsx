import type { Metadata } from "next";
import Link from "next/link";
import { Award, BookOpenCheck, Briefcase, GraduationCap, ShieldAlert } from "lucide-react";
import { practitioners } from "@/data/doctors";
import { servicesData } from "@/data/services";
import { whatsappMessages } from "@/config/whatsapp";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { SiteImage } from "@/components/images/SiteImage";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";

export const metadata: Metadata = {
  title: "Our Doctors & Practitioners",
  description:
    "Meet the two co-founding partners leading Holistic Health Curative in Abbottabad. Profiles formatted transparently pending confirmed partner credentials.",
};

export default function DoctorsPage() {
  return (
    <>
      <PageHeaderBanner
        eyebrow="Practitioners & Stewardship"
        title="Our clinic"
        italicWord="partners."
        description="Both co-founding partners receive equal editorial presence here. Neutral studio portrait frames and credential slots await direct client verification so every published fact remains 100% authentic."
        breadcrumbs={[{ label: "Our Doctors" }]}
      />

      {/* Transparent Accuracy Banner */}
      <section className="border-b border-gold/25 bg-cream/[0.72] py-5">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 text-xs leading-relaxed text-charcoal/85 sm:items-center sm:px-8 lg:px-10">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-botanical sm:mt-0" />
          <p>
            <strong className="font-semibold text-forest">
              Verification Standard:
            </strong>{" "}
            Holistic Health Curative never fabricates academic degrees, medical
            registrations, awards, or portrait identities. Each field below is
            structured cleanly for direct client confirmation.
          </p>
        </div>
      </section>

      {/* Equal Two-Partner Editorial Profiles */}
      <section className="bg-ivory/[0.76] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8 lg:space-y-24 lg:px-10">
          {practitioners.map((partner, idx) => {
            const partnerServices = servicesData.filter((srv) =>
              partner.servicesProvided.includes(srv.slug)
            );
            const reverseLayout = idx % 2 === 1;

            return (
              <article
                key={partner.id}
                id={partner.slug}
                className="scroll-mt-28 rounded-[2rem] border border-gold/25 bg-clean-white p-6 shadow-[0_24px_60px_-22px_rgba(23,55,4,0.14)] sm:p-10 lg:p-12"
              >
                <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Large Editorial Portrait Frame */}
                  <div
                    className={`lg:col-span-5 ${
                      reverseLayout ? "lg:order-2" : ""
                    }`}
                  >
                    <ClipImageReveal className="relative rounded-2xl border border-gold/30">
                      <SiteImage
                        src={partner.image}
                        alt={partner.imageAlt}
                        aspect="portrait"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </ClipImageReveal>
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-gold/25 bg-ivory px-4 py-3 text-xs text-warm-grey">
                      <span>Neutral Temporary Portrait Frame</span>
                      <span className="font-medium text-botanical">
                        {partner.roleLabel}
                      </span>
                    </div>
                  </div>

                  {/* Detailed Structured Profile */}
                  <div
                    className={`lg:col-span-7 ${
                      reverseLayout ? "lg:order-1" : ""
                    }`}
                  >
                    <FadeUp>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="eyebrow-label text-botanical">
                          {partner.roleLabel}
                        </span>
                        <span className="rounded-full border border-gold/30 bg-ivory px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-warm-grey">
                          {partner.verificationStatus}
                        </span>
                      </div>

                      <h2 className="mt-3 font-editorial text-3xl font-medium leading-tight text-forest sm:text-4xl lg:text-[2.75rem]">
                        {partner.fullName}
                      </h2>
                      <p className="mt-1.5 text-sm font-medium text-warm-grey">
                        {partner.confirmedTitle}
                      </p>

                      <blockquote className="mt-6 border-l-2 border-gold pl-5 font-editorial text-2xl italic leading-relaxed text-forest/90">
                        &ldquo;{partner.philosophyQuote}&rdquo;
                      </blockquote>

                      <p className="mt-5 text-base leading-relaxed text-charcoal/85">
                        {partner.biography}
                      </p>

                      {/* Structured Credential Slots */}
                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-cream bg-ivory/60 p-4">
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                            <BookOpenCheck className="h-4 w-4 text-botanical" />
                            <span>Qualifications</span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                            {partner.qualifications}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-cream bg-ivory/60 p-4">
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                            <GraduationCap className="h-4 w-4 text-botanical" />
                            <span>Education</span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                            {partner.education}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-cream bg-ivory/60 p-4">
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                            <Briefcase className="h-4 w-4 text-botanical" />
                            <span>Experience</span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                            {partner.experience}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-cream bg-ivory/60 p-4">
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                            <Award className="h-4 w-4 text-botanical" />
                            <span>Verified Awards</span>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                            {partner.awards}
                          </p>
                        </div>
                      </div>

                      {/* Specializations & Services Personally Provided */}
                      <div className="mt-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                          Areas of Focus &amp; Associated Services
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {partnerServices.map((srv) => (
                            <Link
                              key={srv.slug}
                              href={`/services/${srv.slug}`}
                              className="rounded-full border border-gold/35 bg-ivory px-4 py-1.5 text-xs font-medium text-forest transition-colors hover:border-botanical hover:bg-botanical hover:text-clean-white"
                            >
                              {srv.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 border-t border-cream pt-6">
                        <WhatsAppButton
                          message={whatsappMessages.practitioner(
                            partner.roleLabel
                          )}
                          label={`Enquire with ${partner.roleLabel}`}
                          variant="primary"
                          size="md"
                          magnetic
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

