"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { siteConfig } from "@/config/site-config";
import { whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { SiteImage } from "@/components/images/SiteImage";
import { LUXURY_EASE, SILK_EASE } from "@/lib/animations";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const frameY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 38]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-forest/[0.82] pb-16 pt-28 text-ivory sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Immersive Background Photograph with Continuous Scroll Parallax */}
      <motion.div
        initial={shouldReduceMotion ? { scale: 1 } : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: SILK_EASE }}
        style={shouldReduceMotion ? undefined : { scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <SiteImage
          src={siteImages.hero.main}
          alt="Sunlit luxury Holistic Health Curative sanctuary overlooking mountain greenery"
          priority
          sizes="100vw"
          className="h-full w-full opacity-28"
        />
      </motion.div>

      {/* Atmospheric Multi-Stop Botanical Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-forest-deep/85 via-forest/68 to-forest-deep/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-forest/85 via-transparent to-forest-deep/55"
      />

      {/* Decorative Rotating Gold Ring on Scroll */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        style={shouldReduceMotion ? undefined : { rotate: ringRotate }}
        className="pointer-events-none absolute right-6 top-24 hidden h-56 w-56 opacity-25 will-change-transform lg:block"
      >
        <motion.circle
          cx="120"
          cy="120"
          r="108"
          stroke="#B99B5B"
          strokeWidth="0.75"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.3, ease: LUXURY_EASE }}
        />
      </motion.svg>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Column — Crisp Headline & CTAs */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: textY }}
          className="will-change-transform lg:col-span-7"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/35 bg-forest-deep/55 px-4 py-1.5 backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-light" />
            <span className="eyebrow-label text-gold-light">
              {siteConfig.tagline}
            </span>
          </motion.div>

          <h1 className="mt-7 font-editorial text-5xl font-normal leading-[1.02] tracking-tight text-ivory sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={
                  shouldReduceMotion ? { y: 0 } : { y: "105%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.18, ease: LUXURY_EASE }}
              >
                Natural Healing.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={
                  shouldReduceMotion ? { y: 0 } : { y: "105%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.3, ease: LUXURY_EASE }}
              >
                A Healthier{" "}
                <em className="font-normal italic text-gold-light">Life.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: LUXURY_EASE }}
            className="mt-6 max-w-lg text-base leading-relaxed text-ivory/85 sm:text-lg"
          >
            Personalized natural care uniting Homeopathy, Nutrition, Traditional
            Chinese Medicine, and Beauty &amp; Therapy in Abbottabad.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56, ease: LUXURY_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <WhatsAppButton
              message={whatsappMessages.homepage}
              label="WhatsApp Consultation"
              variant="gold"
              size="lg"
              magnetic
            />

            <Link
              href="/services"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ivory/35 bg-clean-white/5 px-7 py-4 text-xs font-medium uppercase tracking-[0.14em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-gold-light hover:bg-ivory hover:text-forest"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Minimal Hairline Descriptor Strip */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.72, ease: LUXURY_EASE }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ivory/15 pt-5 text-xs uppercase tracking-[0.18em] text-gold-light/85"
          >
            <span>6 Core Disciplines</span>
            <span aria-hidden="true" className="text-ivory/30">
              •
            </span>
            <span>Abbottabad Sanctuary</span>
            <span aria-hidden="true" className="text-ivory/30">
              •
            </span>
            <span>Direct WhatsApp Desk</span>
          </motion.div>
        </motion.div>

        {/* Right Column — Layered Image Composition with Scroll Float */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: frameY }}
          className="relative will-change-transform lg:col-span-5"
        >
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 28, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.28, ease: SILK_EASE }}
            className="relative mx-auto max-w-md lg:max-w-none"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-[13rem] rounded-b-3xl border border-gold/30 sm:-inset-4"
            />

            <div className="relative overflow-hidden rounded-t-[12rem] rounded-b-2xl border border-gold/40 bg-forest-deep shadow-[0_32px_64px_-18px_rgba(8,20,2,0.7)]">
              <SiteImage
                src={siteImages.hero.secondary}
                alt="Amber glass apothecary bottles, dried chamomile, lavender, and mortar on travertine stone"
                aspect="tall"
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/65 via-transparent to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 text-right text-ivory">
                <p className="font-editorial text-xl tracking-wide text-ivory">
                  Body • Mind • Spirit • Emotions
                </p>
              </div>
            </div>

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-4 hidden items-center gap-3 rounded-full border border-gold/40 bg-ivory/95 py-2 pl-2 pr-4 text-forest shadow-xl backdrop-blur-md sm:flex"
            >
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-gold/50 bg-forest">
                <Image
                  src={siteImages.logo}
                  alt={siteConfig.brandName}
                  fill
                  sizes="36px"
                  className="rounded-full object-cover"
                />
              </div>
              <span className="font-editorial text-sm font-semibold text-forest">
                HHC • Abbottabad
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Prompt */}
      <a
        href="#brand-introduction"
        aria-label="Scroll to Holistic Health Curative introduction"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-ivory/65 transition-colors hover:text-gold-light md:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
