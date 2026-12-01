"use client";

import { motion, useReducedMotion } from "framer-motion";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { WhatsAppIcon } from "@/components/buttons/WhatsAppButton";
import { LUXURY_EASE } from "@/lib/animations";

export function FloatingWhatsApp() {
  const shouldReduceMotion = useReducedMotion();
  const href = getWhatsAppUrl(whatsappMessages.appointment);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.6, ease: LUXURY_EASE }}
      className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Request an appointment on WhatsApp"
        className="group relative flex items-center gap-3 rounded-full border border-gold/45 bg-forest px-4 py-3 text-ivory shadow-[0_18px_40px_-10px_rgba(15,38,2,0.55)] transition-all duration-300 hover:border-gold hover:bg-botanical focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:px-5 sm:py-3.5"
      >
        {!shouldReduceMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 animate-ping rounded-full bg-botanical/30 [animation-duration:3.2s]"
          />
        )}
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold transition-colors duration-300 group-hover:bg-ivory group-hover:text-forest">
          <WhatsAppIcon className="h-4 w-4" />
        </span>
        <span className="hidden pr-1 text-left sm:block">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light">
            Direct Desk
          </span>
          <span className="block text-xs font-medium tracking-wide text-ivory">
            WhatsApp Enquiry
          </span>
        </span>
      </a>
    </motion.div>
  );
}

