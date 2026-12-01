"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { clipRevealVariant, viewportReveal } from "@/lib/animations";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { cn } from "@/lib/utils";

interface ClipImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ClipImageReveal({
  children,
  delay = 0,
  className,
}: ClipImageRevealProps) {
  const direction = useScrollDirection();

  return (
    <motion.div
      variants={clipRevealVariant}
      initial="hidden"
      whileInView="visible"
      viewport={viewportReveal}
      custom={{ delay, direction }}
      className={cn("overflow-hidden will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
