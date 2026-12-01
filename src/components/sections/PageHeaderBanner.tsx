"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { siteImages } from "@/config/site-images";
import { LUXURY_EASE } from "@/lib/animations";
import { SiteImage } from "@/components/images/SiteImage";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderBannerProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description: string;
  breadcrumbs: Crumb[];
  backgroundImage?: string;
}

export function PageHeaderBanner({
  eyebrow,
  title,
  italicWord,
  description,
  breadcrumbs,
  backgroundImage = siteImages.backgrounds.botanical,
}: PageHeaderBannerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-forest/[0.84] pb-16 pt-32 text-ivory sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
      {/* Background atmospheric botanical image */}
      <div className="pointer-events-none absolute inset-0 opacity-15">
        <SiteImage
          src={backgroundImage}
          alt=""
          priority
          sizes="100vw"
          className="h-full w-full"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest/72 to-forest/82"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ivory/70">
            <li>
              <Link href="/" className="transition-colors hover:text-gold-light">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-gold/70" />
                {crumb.href && idx < breadcrumbs.length - 1 ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gold-light">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="max-w-3xl"
        >
          <p className="eyebrow-label text-gold-light">{eyebrow}</p>
          <h1 className="mt-4 font-editorial text-4xl font-normal leading-[1.06] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
            {title}{" "}
            {italicWord && (
              <em className="font-normal italic text-gold-light">
                {italicWord}
              </em>
            )}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

