"use client";

import Image from "next/image";
import { useState } from "react";
import { siteImages } from "@/config/site-images";
import { cn } from "@/lib/utils";

export type AspectPreset =
  | "auto"
  | "square"
  | "portrait"
  | "tall"
  | "landscape"
  | "wide";

const aspectClassMap: Record<AspectPreset, string> = {
  auto: "",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  tall: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
};

interface SiteImageProps {
  src: string;
  alt: string;
  aspect?: AspectPreset;
  sizes?: string;
  priority?: boolean;
  hoverZoom?: boolean;
  objectPosition?: "center" | "top" | "bottom" | "left" | "right";
  objectFit?: "cover" | "contain";
  className?: string;
  imageClassName?: string;
  fallbackSrc?: string;
}

export function SiteImage({
  src,
  alt,
  aspect = "auto",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  hoverZoom = false,
  objectPosition = "center",
  objectFit = "cover",
  className,
  imageClassName,
  fallbackSrc = siteImages.placeholders.default,
}: SiteImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  const objectPosClass =
    objectPosition === "top"
      ? "object-top"
      : objectPosition === "bottom"
        ? "object-bottom"
        : objectPosition === "left"
          ? "object-left"
          : objectPosition === "right"
            ? "object-right"
            : "object-center";

  const objectFitClass =
    objectFit === "contain" ? "object-contain" : "object-cover";

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-cream/60",
        aspectClassMap[aspect],
        className
      )}
    >
      <Image
        src={currentSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        onError={() => {
          if (currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          }
        }}
        className={cn(
          objectFitClass,
          objectPosClass,
          hoverZoom &&
            "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 will-change-transform",
          imageClassName
        )}
      />
    </div>
  );
}

