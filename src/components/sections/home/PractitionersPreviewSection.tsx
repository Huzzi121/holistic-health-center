import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { practitioners } from "@/data/doctors";
import { whatsappMessages } from "@/config/whatsapp";
import { SiteImage } from "@/components/images/SiteImage";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { ScrollFloat } from "@/components/animations/ScrollFloat";

export function PractitionersPreviewSection() {
  return (
    <section className="relative overflow-hidden bg-ivory/[0.76] pb-8 pt-20 text-charcoal sm:pb-10 sm:pt-24 lg:pb-12 lg:pt-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-label text-botanical">Meet Our Practitioners</p>
          <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl lg:text-[3.3rem]">
            Guided by{" "}
            <em className="italic text-botanical">two clinic partners</em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Equal stewardship — full credentials published upon client
            confirmation.
          </p>
        </FadeUp>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {practitioners.map((partner, idx) => (
            <ScrollFloat
              key={partner.id}
              offset={idx % 2 === 1 ? 16 : -10}
              className="h-full"
            >
              <FadeUp delay={idx * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/25 bg-clean-white text-charcoal shadow-[0_20px_50px_-24px_rgba(23,55,4,0.16)] transition-all duration-500 hover:border-gold/55">
                  <div className="relative">
                    <ClipImageReveal delay={idx * 0.1}>
                      <SiteImage
                        src={partner.image}
                        alt={partner.imageAlt}
                        aspect="portrait"
                        hoverZoom
                        sizes="(max-width: 1024px) 100vw, 45vw"
                      />
                    </ClipImageReveal>

                    <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-forest shadow-sm backdrop-blur-sm">
                      <ShieldCheck className="h-3.5 w-3.5 text-botanical" />
                      <span>Placeholder Portrait</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="eyebrow-label text-botanical">
                          {partner.roleLabel}
                        </span>
                        <span className="rounded-full bg-cream px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-warm-grey">
                          Pending Confirmation
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-editorial text-2xl font-medium text-forest sm:text-3xl">
                        {partner.fullName}
                      </h3>

                      <blockquote className="mt-4 border-l-2 border-gold/60 pl-4 font-editorial text-lg italic leading-relaxed text-forest/90">
                        &ldquo;{partner.philosophyQuote}&rdquo;
                      </blockquote>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {partner.specializations.slice(0, 2).map((spec) => (
                          <span
                            key={spec}
                            className="rounded-full border border-gold/30 bg-ivory px-3 py-1 text-xs text-forest"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-cream pt-5">
                      <Link
                        href={`/doctors#${partner.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
                      >
                        <span>Full Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <WhatsAppButton
                        message={whatsappMessages.practitioner(partner.roleLabel)}
                        label="Enquire"
                        variant="outline"
                        size="sm"
                      />
                    </div>
                  </div>
                </article>
              </FadeUp>
            </ScrollFloat>
          ))}
        </div>
      </div>
    </section>
  );
}
