import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { whatsappMessages } from "@/config/whatsapp";
import { coreHomepageServices } from "@/data/services";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-gold/30 bg-forest/[0.88] text-ivory">
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-botanical/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-gold/50 bg-forest-deep shadow-md">
                <Image
                  src={siteImages.logo}
                  alt={`${siteConfig.brandName} emblem`}
                  fill
                  sizes="64px"
                  className="rounded-full object-cover"
                />
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-ivory">
                  {siteConfig.brandName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold-light">
                  {siteConfig.tagline}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/75">
              A holistic wellness and therapy sanctuary in Abbottabad bringing
              together Homeopathy, Nutrition, Traditional Chinese Medicine,
              Acupuncture, and Beauty &amp; Therapy under one calm roof.
            </p>

            <div className="mt-6">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Message on WhatsApp"
                variant="gold"
                size="sm"
              />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="sm:col-span-6 lg:col-span-2">
            <p className="eyebrow-label text-gold-light">Explore</p>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/80">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="sm:col-span-6 lg:col-span-3">
            <p className="eyebrow-label text-gold-light">Core Pillars</p>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/80">
              {coreHomepageServices.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="transition-colors hover:text-gold-light"
                  >
                    {srv.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <p className="eyebrow-label text-gold-light">Abbottabad Sanctuary</p>
            <ul className="mt-5 space-y-4 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.contact.address}
                  <span className="mt-1 block text-xs text-ivory/50">
                    ({siteConfig.contact.addressConfirmationNote})
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <span className="block">
                    Landline: {siteConfig.contact.phoneLandline}
                  </span>
                  <span className="mt-0.5 block text-xs text-ivory/65">
                    Mobile: {siteConfig.contact.mobileNumbers.join(" / ")}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-gold-light"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-3 text-xs text-ivory/60">
              {siteConfig.social.map((soc) => (
                <Link
                  key={soc.label}
                  href="/contact"
                  className="rounded-full border border-ivory/20 px-3 py-1 transition-colors hover:border-gold/50 hover:text-gold-light"
                >
                  {soc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="gold-divider my-10" />

        <div className="flex flex-col justify-between gap-4 text-xs text-ivory/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights
            reserved.
          </p>
          <p className="max-w-2xl leading-relaxed">
            {siteConfig.legalNote}
          </p>
        </div>
      </div>
    </footer>
  );
}

