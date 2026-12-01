"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { cn } from "@/lib/utils";
import { MagneticWrap } from "@/components/animations/MagneticWrap";

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-4 w-4 shrink-0", className)}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

type ButtonVariant = "primary" | "forest" | "gold" | "outline" | "outline-light" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  showIcon?: boolean;
  showArrow?: boolean;
  className?: string;
  children?: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-botanical text-clean-white hover:bg-forest shadow-[0_10px_28px_-10px_rgba(23,55,4,0.45)] border border-botanical/80",
  forest:
    "bg-forest text-ivory hover:bg-forest-deep shadow-[0_12px_32px_-12px_rgba(23,55,4,0.5)] border border-gold/30",
  gold:
    "bg-gold text-forest-deep hover:bg-gold-light shadow-[0_10px_28px_-10px_rgba(185,155,91,0.45)] border border-gold/60",
  outline:
    "bg-transparent text-forest border border-forest/35 hover:border-forest hover:bg-forest hover:text-ivory",
  "outline-light":
    "bg-clean-white/5 text-ivory border border-ivory/35 hover:bg-ivory hover:text-forest backdrop-blur-sm",
  ghost:
    "bg-transparent text-botanical hover:text-forest px-0 border-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.14em]",
  md: "px-6 py-3.5 text-xs sm:text-sm tracking-[0.12em]",
  lg: "px-8 py-4 text-sm tracking-[0.12em]",
};

export function WhatsAppButton({
  message = whatsappMessages.general,
  label = "Enquire on WhatsApp",
  variant = "primary",
  size = "md",
  magnetic = false,
  showIcon = true,
  showArrow = true,
  className,
  children,
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(message);

  const linkNode = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {showIcon && (
        <WhatsAppIcon className="transition-transform duration-300 group-hover:scale-110" />
      )}
      <span>{children ?? label}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </a>
  );

  if (magnetic) {
    return <MagneticWrap className="inline-block">{linkNode}</MagneticWrap>;
  }

  return linkNode;
}

