"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqCategories, faqsData, type FAQCategory } from "@/data/faqs";
import { LUXURY_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function FaqsAccordionClient() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<"All" | FAQCategory>(
    "All"
  );
  const [openId, setOpenId] = useState<string | null>(faqsData[0]?.id ?? null);

  const visibleFaqs =
    activeCategory === "All"
      ? faqsData
      : faqsData.filter((f) => f.category === activeCategory);

  return (
    <div>
      {/* Category Selector */}
      <div className="flex flex-wrap gap-2.5 border-b border-gold/25 pb-6">
        <button
          type="button"
          onClick={() => setActiveCategory("All")}
          className={cn(
            "rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all",
            activeCategory === "All"
              ? "border-forest bg-forest text-ivory"
              : "border-gold/30 bg-clean-white text-forest hover:border-botanical hover:text-botanical"
          )}
        >
          All Categories
        </button>
        {faqCategories.map((cat) => {
          const selected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all",
                selected
                  ? "border-forest bg-forest text-ivory"
                  : "border-gold/30 bg-clean-white text-forest hover:border-botanical hover:text-botanical"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Accordion List */}
      <div className="mt-8 space-y-4">
        {visibleFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={cn(
                "overflow-hidden rounded-2xl border transition-colors duration-300",
                isOpen
                  ? "border-botanical/50 bg-clean-white shadow-[0_18px_40px_-20px_rgba(23,55,4,0.16)]"
                  : "border-gold/25 bg-clean-white/85 hover:border-gold/55"
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
              >
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-botanical">
                    {faq.category}
                  </span>
                  <span className="mt-1 block font-editorial text-xl font-medium text-forest sm:text-2xl">
                    {faq.question}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    isOpen
                      ? "rotate-45 border-forest bg-forest text-ivory"
                      : "border-gold/40 bg-ivory text-forest"
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-cream px-6 pb-6 pt-4 text-sm leading-relaxed text-charcoal/85 sm:px-8 sm:text-base">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

