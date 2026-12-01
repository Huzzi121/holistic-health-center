import type { Metadata } from "next";
import { Clock, ExternalLink, Info, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { siteImages } from "@/config/site-images";
import {
  isWhatsAppNumberConfigured,
  WHATSAPP_NUMBER,
  whatsappMessages,
} from "@/config/whatsapp";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Holistic Health Curative in Abbottabad, Pakistan via WhatsApp for appointments, service availability, and clinic directions.",
};

export default function ContactPage() {
  const whatsAppReady = isWhatsAppNumberConfigured();

  return (
    <>
      <PageHeaderBanner
        eyebrow="Visit or Message Us"
        title="Connect with our"
        italicWord="Abbottabad sanctuary."
        description="All consultation enquiries and appointment coordination are handled directly through WhatsApp for personal, attentive response."
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* Verification Note */}
      <section className="border-b border-gold/25 bg-cream/[0.72] py-5">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-5 text-xs leading-relaxed text-charcoal/85 sm:items-center sm:px-8 lg:px-10">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-botanical sm:mt-0" />
          <p>
            <strong className="font-semibold text-forest">
              Client Confirmation Status:
            </strong>{" "}
            Contact numbers, address, and email reflect supplied clinic
            materials and remain subject to final client verification. Neither
            supplied mobile line is assumed to be the active WhatsApp number.
          </p>
        </div>
      </section>

      <section className="bg-ivory/[0.76] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Primary WhatsApp Desk + Clinic Details */}
            <div className="space-y-8 lg:col-span-6">
              {/* Primary WhatsApp Card */}
              <FadeUp className="rounded-3xl border border-gold/35 bg-forest p-8 text-ivory shadow-[0_24px_56px_-20px_rgba(23,55,4,0.45)] sm:p-10">
                <p className="eyebrow-label text-gold-light">
                  Primary Conversion Desk
                </p>
                <h2 className="mt-3 font-editorial text-3xl font-normal sm:text-4xl">
                  Request an appointment via{" "}
                  <em className="italic text-gold-light">WhatsApp</em>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80 sm:text-base">
                  To preserve personal communication, HHC does not use automated
                  online booking forms. Tap below to begin a direct WhatsApp
                  enquiry with our clinic desk.
                </p>

                <div className="mt-6 rounded-2xl border border-ivory/15 bg-forest-deep/65 p-4 text-xs text-ivory/75">
                  <span className="block font-semibold uppercase tracking-[0.14em] text-gold-light">
                    WhatsApp Configuration Status
                  </span>
                  <span className="mt-1 block">
                    {whatsAppReady
                      ? `Confirmed WhatsApp Desk Active (${WHATSAPP_NUMBER})`
                      : `Placeholder active (${WHATSAPP_NUMBER}) — awaiting client's confirmed WhatsApp number in src/config/whatsapp.ts`}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <WhatsAppButton
                    message={whatsappMessages.appointment}
                    label="Request Appointment"
                    variant="gold"
                    size="lg"
                    magnetic
                  />
                  <WhatsAppButton
                    message={whatsappMessages.general}
                    label="General Enquiry"
                    variant="outline-light"
                    size="lg"
                  />
                </div>
              </FadeUp>

              {/* Detailed Clinic Contact Cards */}
              <FadeUp
                delay={0.1}
                className="rounded-3xl border border-gold/25 bg-clean-white p-7 sm:p-9"
              >
                <h3 className="font-editorial text-2xl font-medium text-forest sm:text-3xl">
                  Clinic Directory
                </h3>
                <p className="mt-1 text-xs text-warm-grey">
                  Supplied details pending final publication sign-off
                </p>

                <div className="mt-6 divide-y divide-cream">
                  {/* Address */}
                  <div className="flex items-start gap-4 py-5 first:pt-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ivory text-botanical">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                        Clinic Address
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal/85">
                        {siteConfig.contact.address}
                      </p>
                      <a
                        href={siteConfig.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-botanical hover:text-forest"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  {/* Landline */}
                  <div className="flex items-start gap-4 py-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ivory text-botanical">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                        Landline Telephone
                      </p>
                      <a
                        href={`tel:${siteConfig.contact.phoneLandline.replace(/[^+\d]/g, "")}`}
                        className="mt-1 inline-block text-sm font-medium text-charcoal hover:text-botanical"
                      >
                        {siteConfig.contact.phoneLandline}
                      </a>
                    </div>
                  </div>

                  {/* Mobile Lines */}
                  <div className="flex items-start gap-4 py-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ivory text-botanical">
                      <Smartphone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                        Supplied Mobile Numbers
                      </p>
                      <div className="mt-1 flex flex-wrap gap-3 text-sm font-medium text-charcoal">
                        {siteConfig.contact.mobileNumbers.map((num) => (
                          <a
                            key={num}
                            href={`tel:${num.replace(/[^+\d]/g, "")}`}
                            className="hover:text-botanical"
                          >
                            {num}
                          </a>
                        ))}
                      </div>
                      <p className="mt-1 text-xs text-warm-grey">
                        {siteConfig.contact.mobileClarification}
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 py-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ivory text-botanical">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-1 inline-block text-sm font-medium text-charcoal hover:text-botanical"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  {/* Opening Hours */}
                  <div className="flex items-start gap-4 py-5 last:pb-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ivory text-botanical">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                        Opening Hours
                      </p>
                      <p className="mt-1 text-sm text-charcoal/80">
                        {siteConfig.contact.openingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            </div>

            {/* Right Column: Clinic Interior + Embedded Map + Social Placeholders */}
            <div className="space-y-8 lg:col-span-6">
              <FadeUp delay={0.08}>
                <div className="overflow-hidden rounded-3xl border border-gold/25 bg-clean-white shadow-sm">
                  <SiteImage
                    src={siteImages.clinic.reception}
                    alt="Holistic Health Curative reception area in Abbottabad"
                    aspect="landscape"
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                  <div className="p-6">
                    <p className="eyebrow-label text-botanical">
                      Abbottabad Location Map
                    </p>
                    <p className="mt-1.5 text-sm text-charcoal/80">
                      {siteConfig.contact.address}
                    </p>
                  </div>

                  <div className="border-t border-cream">
                    <iframe
                      title="Holistic Health Curative Abbottabad Map"
                      src={siteConfig.contact.googleMapsEmbedQuery}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-72 w-full border-0 sm:h-80"
                    />
                  </div>
                </div>
              </FadeUp>

              {/* Social Links Placeholder Box */}
              <FadeUp
                delay={0.14}
                className="rounded-3xl border border-gold/25 bg-clean-white p-7"
              >
                <p className="eyebrow-label text-botanical">
                  Official Social Channels
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-medium text-forest">
                  Follow Holistic Health Curative
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-warm-grey">
                  Official verified social media handles are pending final
                  client confirmation. In the meantime, connect directly via
                  WhatsApp.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {siteConfig.social.map((soc) => (
                    <div
                      key={soc.label}
                      className="rounded-2xl border border-gold/25 bg-ivory/70 px-4 py-3"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                        {soc.label}
                      </p>
                      <p className="mt-1 text-xs text-warm-grey">{soc.handle}</p>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

