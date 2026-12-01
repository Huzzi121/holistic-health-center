import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { SiteImage } from "@/components/images/SiteImage";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { ParallaxFrame } from "@/components/animations/ParallaxFrame";
import { ScrollFloat } from "@/components/animations/ScrollFloat";

const holisticDimensions = [
  { title: "Body", detail: "Physical ease & vitality" },
  { title: "Mind", detail: "Clarity & calm focus" },
  { title: "Spirit", detail: "Quiet natural balance" },
  { title: "Emotions", detail: "Unhurried, attentive care" },
];

export function BrandIntroductionSection() {
  return (
    <section
      id="brand-introduction"
      className="relative overflow-hidden bg-ivory/[0.76] pb-8 pt-20 sm:pb-10 sm:pt-24 lg:pb-12 lg:pt-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Editorial Narrative — Streamlined */}
        <div className="lg:col-span-6">
          <FadeUp>
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-gold/45 bg-forest">
                <Image
                  src={siteImages.logo}
                  alt={siteConfig.brandName}
                  fill
                  sizes="36px"
                  className="rounded-full object-cover"
                />
              </div>
              <p className="eyebrow-label text-botanical">Our Sanctuary</p>
            </div>

            <h2 className="mt-5 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl lg:text-[3.3rem]">
              Holistic care for the{" "}
              <em className="italic text-botanical">whole person.</em>
            </h2>
          </FadeUp>

          <FadeUp delay={0.08}>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Rooted in Abbottabad (est. {siteConfig.established.year}
              <span title={siteConfig.established.confirmationNote}>*</span>),
              Holistic Health Curative brings natural therapies together inside
              calm, unhurried rooms.
            </p>
            <p className="mt-2 text-xs text-warm-grey">
              *{siteConfig.established.confirmationNote}.
            </p>
          </FadeUp>

          {/* Compact 4-Dimension Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {holisticDimensions.map((dim, idx) => (
              <FadeUp key={dim.title} delay={idx * 0.05}>
                <div className="rounded-2xl border border-gold/25 bg-clean-white/85 px-4 py-3.5 transition-colors duration-300 hover:border-gold/60 hover:bg-clean-white">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl font-medium text-forest">
                      {dim.title}
                    </h3>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-warm-grey">{dim.detail}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.14} className="mt-8">
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 border-b border-forest/35 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-botanical hover:text-botanical"
            >
              <span>Our Story &amp; Philosophy</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>

        {/* Right Overlapping Editorial Imagery with Bi-Directional Parallax */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <ParallaxFrame speed={-10}>
              <ClipImageReveal className="rounded-3xl border border-gold/25 shadow-[0_28px_60px_-20px_rgba(23,55,4,0.22)]">
                <SiteImage
                  src={siteImages.clinic.reception}
                  alt="Calm holistic reception lounge with travertine stone and indoor olive tree"
                  aspect="landscape"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </ClipImageReveal>
            </ParallaxFrame>

            <ScrollFloat
              offset={20}
              className="relative -mt-10 ml-auto w-3/4 sm:-mt-16 sm:w-2/3"
            >
              <ClipImageReveal
                delay={0.12}
                className="rounded-2xl border-4 border-ivory shadow-[0_24px_48px_-14px_rgba(23,55,4,0.28)]"
              >
                <SiteImage
                  src={siteImages.clinic.interior}
                  alt="Private serene treatment suite draped in warm ivory linen"
                  aspect="landscape"
                  sizes="(max-width: 1024px) 75vw, 32vw"
                />
              </ClipImageReveal>
            </ScrollFloat>
          </div>
        </div>
      </div>
    </section>
  );
}
