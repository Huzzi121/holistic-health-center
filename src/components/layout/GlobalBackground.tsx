import Image from "next/image";
import { siteImages } from "@/config/site-images";

export function GlobalBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ivory"
    >
      <Image
        src={siteImages.backgrounds.globalBotanical}
        alt=""
        fill
        priority
        sizes="100vw"
        className="scale-[1.04] object-cover object-center blur-[3px] saturate-[0.9] contrast-[0.96]"
      />
      {/* Subtle warm tint so bright highlights blend smoothly into HHC's ivory & forest palette */}
      <div className="absolute inset-0 bg-ivory/20" />
    </div>
  );
}

