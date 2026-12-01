import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, HeartHandshake, Leaf, Sparkles } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { practitioners } from "@/data/doctors";
import { PageHeaderBanner } from "@/components/sections/PageHeaderBanner";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { BotanicalFlourish } from "@/components/animations/BotanicalFlourish";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the philosophy, heritage, and whole-person wellness values of Holistic Health Curative (HHC) in Abbottabad, Pakistan.",
};

const valuesList = [
  {
    icon: Leaf,
    title: "Rooted in Nature",
    description:
      "We draw inspiration from botanical, homeopathic, and classical Eastern wisdom that respects the body's own pace.",
  },
  {
    icon: HeartHandshake,
    title: "Unhurried Listening",
    description:
      "Consultations are structured for thoughtful dialogue rather than rushed clinical turnover.",
  },
  {
    icon: Compass,
    title: "Honest Clarity",
    description:
      "We publish only verified claims and transparently label clinical details, hours, and services awaiting client confirmation.",
  },
  {
    icon: Sparkles,
    title: "Whole-Person Harmony",
    description:
      "Every pathway considers physical ease, nutrition, emotional steadiness, and restful living together.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeaderBanner
        eyebrow="About Holistic Health Curative"
        title="Where natural care meets"
        italicWord="serene stillness."
        description="A sanctuary in Abbottabad integrating Homeopathy, Nutrition, Traditional Chinese Medicine, and restorative therapies around the whole individual."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Section 1: About HHC & Our History */}
      <section className="bg-ivory/[0.76] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <FadeUp>
              <div className="flex items-center gap-3.5">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gold/50 bg-forest">
                  <Image
                    src={siteImages.logo}
                    alt={`${siteConfig.brandName} emblem`}
                    fill
                    sizes="48px"
                    className="rounded-full object-cover"
                  />
                </div>
                <span className="eyebrow-label text-botanical">
                  Our History &amp; Heritage
                </span>
              </div>

              <h2 className="mt-6 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl">
                Stewarding holistic wellness in{" "}
                <em className="italic text-botanical">Abbottabad</em>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-charcoal/85 sm:text-lg">
                Holistic Health Curative (HHC) was envisioned as a warm, calm,
                and thoughtfully curated wellness centre in Abbottabad, Pakistan.
                Clinic reference records note its founding in{" "}
                <strong className="font-medium text-forest">
                  {siteConfig.established.year}
                </strong>{" "}
                (subject to final client archive confirmation).
              </p>

              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                Rather than separating physical discomfort from nourishment,
                stress, sleep, or emotional rhythm, the centre brings together
                distinct natural modalities—from Homeopathy and Nutrition to
                Traditional Chinese Medicine, Acupuncture, and gentle Beauty
                &amp; Therapy rituals—inside quiet, natural-material rooms.
              </p>

              <div className="mt-8 rounded-2xl border border-gold/30 bg-clean-white/80 p-5 text-xs leading-relaxed text-warm-grey">
                <strong className="font-semibold uppercase tracking-[0.14em] text-forest">
                  Transparency Note:
                </strong>{" "}
                Specific archival dates, practitioner biographies, and current
                service availability are marked pending final confirmation by
                HHC&apos;s clinic partners.
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-6">
            <ClipImageReveal className="rounded-3xl border border-gold/30 shadow-[0_28px_60px_-20px_rgba(23,55,4,0.2)]">
              <SiteImage
                src={siteImages.clinic.reception}
                alt="Holistic Health Curative reception lounge in warm stone and forest tones"
                aspect="landscape"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
            </ClipImageReveal>
          </div>
        </div>
      </section>

      {/* Section 2: Philosophy & Holistic Approach */}
      <section className="bg-forest/[0.84] py-20 text-ivory sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp className="mx-auto max-w-3xl text-center">
            <p className="eyebrow-label text-gold-light">Our Philosophy</p>
            <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.08] sm:text-5xl">
              Body, Mind, Spirit &amp;{" "}
              <em className="italic text-gold-light">Emotions</em>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/80 sm:text-lg">
              True wellbeing extends beyond the absence of temporary symptoms.
              Our holistic approach treats each visitor as an interconnected
              whole, adapting conversation and restorative care to the season of
              life you are in.
            </p>
          </FadeUp>

          <BotanicalFlourish className="mx-auto my-12 max-w-md" tone="ivory" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "01 • Physical Body",
                text: "Supporting daily comfort, movement, digestion, and restful sleep rhythms through natural nourishment and gentle therapies.",
              },
              {
                label: "02 • Clarity of Mind",
                text: "Providing clear educational understanding so visitors feel informed and empowered without fear or overwhelm.",
              },
              {
                label: "03 • Quiet Spirit",
                text: "Offering sanctuary spaces—warm timber, linen, and calm acoustics—where nervous tension can naturally settle.",
              },
              {
                label: "04 • Emotional Ease",
                text: "Listening respectfully to how stress, seasons, and life transitions weave into physical vitality.",
              },
            ].map((item, idx) => (
              <FadeUp key={item.label} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-gold/25 bg-forest-deep/65 p-7">
                  <p className="eyebrow-label text-gold-light">{item.label}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                    {item.text}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Our Values */}
      <section className="bg-ivory/[0.76] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FadeUp className="max-w-2xl">
            <p className="eyebrow-label text-botanical">Our Core Values</p>
            <h2 className="mt-4 font-editorial text-4xl font-normal text-forest sm:text-5xl">
              Guided by gentleness &amp;{" "}
              <em className="italic text-botanical">clinical integrity</em>
            </h2>
          </FadeUp>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {valuesList.map((val, idx) => {
              const Icon = val.icon;
              return (
                <FadeUp key={val.title} delay={idx * 0.07}>
                  <div className="flex h-full gap-5 rounded-2xl border border-gold/25 bg-clean-white p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory text-botanical">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-2xl font-medium text-forest">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                        {val.description}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Meet Our Partners Preview */}
      <section className="bg-ivory/[0.76] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow-label text-botanical">Leadership</p>
              <h2 className="mt-3 font-editorial text-4xl font-normal text-forest sm:text-5xl">
                Meet our clinic partners
              </h2>
            </div>
            <Link
              href="/doctors"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
            >
              <span>Full Practitioner Profiles</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {practitioners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col gap-6 rounded-3xl border border-gold/25 bg-clean-white p-6 sm:flex-row sm:items-center"
              >
                <SiteImage
                  src={partner.image}
                  alt={partner.imageAlt}
                  aspect="portrait"
                  className="w-full shrink-0 rounded-2xl sm:w-40"
                />
                <div>
                  <span className="eyebrow-label text-botanical">
                    {partner.roleLabel}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-medium text-forest">
                    {partner.fullName}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal/75">
                    {partner.biography}
                  </p>
                  <Link
                    href={`/doctors#${partner.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-botanical hover:text-forest"
                  >
                    <span>Explore Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

