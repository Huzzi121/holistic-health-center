"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { featuredHomeEquipment } from "@/data/equipment";
import { whatsappMessages } from "@/config/whatsapp";
import { SiteImage } from "@/components/images/SiteImage";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { FadeUp } from "@/components/animations/RevealText";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { LUXURY_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function EquipmentPreviewSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeItem =
    featuredHomeEquipment[activeIndex] ?? featuredHomeEquipment[0];

  return (
    <section className="relative overflow-hidden bg-ivory/[0.76] pb-20 pt-8 sm:pb-24 sm:pt-10 lg:pb-28 lg:pt-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeUp className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="eyebrow-label text-botanical">
              Equipment &amp; Facilities
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl">
              Serene suites &amp;{" "}
              <em className="italic text-botanical">facilities</em>
            </h2>
            <p className="mt-3 text-sm text-charcoal/75 sm:text-base">
              Equipment availability is confirmed directly via WhatsApp.
            </p>
          </div>

          <Link
            href="/equipment"
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-forest/30 bg-ivory px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-ivory lg:self-auto"
          >
            <span>All Facilities</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Selector List */}
          <div className="space-y-3 lg:col-span-5">
            {featuredHomeEquipment.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <FadeUp key={item.slug} delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "w-full rounded-2xl border px-5 py-4 text-left transition-all duration-300",
                      selected
                        ? "border-forest bg-forest text-ivory shadow-[0_18px_40px_-14px_rgba(23,55,4,0.45)]"
                        : "border-gold/25 bg-clean-white/85 text-charcoal hover:border-gold/60 hover:bg-clean-white"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "text-[10px] font-semibold uppercase tracking-[0.18em]",
                          selected ? "text-gold-light" : "text-botanical"
                        )}
                      >
                        {item.category}
                      </span>
                      <span
                        className={cn(
                          "font-editorial text-xs",
                          selected ? "text-gold-light" : "text-warm-grey"
                        )}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "mt-1 font-editorial text-xl font-medium sm:text-2xl",
                        selected ? "text-ivory" : "text-forest"
                      )}
                    >
                      {item.name}
                    </p>
                  </button>
                </FadeUp>
              );
            })}
          </div>

          {/* Active Showcase Card */}
          <div className="lg:col-span-7">
            <ClipImageReveal>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.slug}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.42, ease: LUXURY_EASE }}
                  className="overflow-hidden rounded-3xl border border-gold/30 bg-clean-white shadow-[0_24px_60px_-20px_rgba(23,55,4,0.18)]"
                >
                  <SiteImage
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    aspect="landscape"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />

                  <div className="p-6 sm:p-8">
                    <span className="inline-block rounded-full border border-gold/35 bg-ivory px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-botanical">
                      Availability Pending Confirmation
                    </span>

                    <h3 className="mt-3 font-editorial text-2xl font-medium text-forest sm:text-3xl">
                      {activeItem.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                      {activeItem.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-cream pt-5">
                      <WhatsAppButton
                        message={whatsappMessages.equipment(activeItem.name)}
                        label="Check Availability"
                        variant="primary"
                        size="sm"
                      />
                      <Link
                        href="/equipment"
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
                      >
                        Full Equipment Details →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </ClipImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
