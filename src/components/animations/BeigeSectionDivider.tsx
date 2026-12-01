"use client";

import { motion } from "framer-motion";
import { LUXURY_EASE, viewportReveal } from "@/lib/animations";

export function BeigeSectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden bg-ivory/[0.76] py-3 sm:py-4"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-5 sm:px-8 lg:px-10">
        {/* Left extending hairline */}
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={viewportReveal}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-gold/45 to-gold/85 will-change-transform"
        />

        {/* Central Botanical Diamond & Leaf Crest */}
        <div className="flex shrink-0 items-center gap-2.5">
          <span className="h-1 w-1 rounded-full bg-gold/75" />
          <svg viewBox="0 0 44 20" fill="none" className="h-5 w-11">
            <motion.path
              d="M22 2L28 10L22 18L16 10L22 2Z"
              stroke="#B99B5B"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={viewportReveal}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
            />
            <motion.path
              d="M4 10C8 6.5 11.5 6.5 14 10C11.5 13.5 8 13.5 4 10Z"
              stroke="#5E7A09"
              strokeWidth="1.1"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={viewportReveal}
              transition={{ duration: 0.75, delay: 0.12, ease: LUXURY_EASE }}
            />
            <motion.path
              d="M40 10C36 6.5 32.5 6.5 30 10C32.5 13.5 36 13.5 40 10Z"
              stroke="#5E7A09"
              strokeWidth="1.1"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={viewportReveal}
              transition={{ duration: 0.75, delay: 0.12, ease: LUXURY_EASE }}
            />
            <circle cx="22" cy="10" r="1.6" fill="#173704" />
          </svg>
          <span className="h-1 w-1 rounded-full bg-gold/75" />
        </div>

        {/* Right extending hairline */}
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={viewportReveal}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-gold/45 to-gold/85 will-change-transform"
        />
      </div>
    </div>
  );
}

