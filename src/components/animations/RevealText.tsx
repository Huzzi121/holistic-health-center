"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUpVariant, maskedLineVariant, viewportReveal } from "@/lib/animations";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeUp({ children, delay = 0, className }: RevealProps) {
  const direction = useScrollDirection();

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportReveal}
      custom={{ delay, direction }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

export function MaskedReveal({ children, delay = 0, className }: RevealProps) {
  const direction = useScrollDirection();

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        variants={maskedLineVariant}
        initial="hidden"
        whileInView="visible"
        viewport={viewportReveal}
        custom={{ delay, direction }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
