import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import { getWhatsAppUrl, whatsappMessages } from "@/config/whatsapp";
import { SiteImage } from "@/components/images/SiteImage";
import { ClipImageReveal } from "@/components/animations/ClipImageReveal";
import { FadeUp } from "@/components/animations/RevealText";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  featured?: boolean;
  compact?: boolean;
  className?: string;
}

export function ServiceCard({
  service,
  index = 0,
  featured = false,
  compact = false,
  className,
}: ServiceCardProps) {
  return (
    <FadeUp
      delay={Math.min((index % 4) * 0.06, 0.18)}
      className={cn("h-full", className)}
    >
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/20 bg-clean-white transition-all duration-500 hover:border-gold/55 hover:shadow-[0_24px_54px_-18px_rgba(23,55,4,0.16)]">
        <Link
          href={`/services/${service.slug}`}
          className="block overflow-hidden"
        >
          <ClipImageReveal delay={Math.min((index % 4) * 0.05, 0.15)}>
            <SiteImage
              src={service.image}
              alt={service.imageAlt}
              aspect={featured ? "landscape" : "tall"}
              hoverZoom
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </ClipImageReveal>
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-botanical">
                {service.category}
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-warm-grey">
                0{index + 1}
              </span>
            </div>

            <h3 className="mt-2 font-editorial text-2xl font-medium text-forest transition-colors group-hover:text-botanical sm:text-[1.65rem]">
              <Link href={`/services/${service.slug}`}>{service.name}</Link>
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
              {compact ? service.tagline : service.shortDescription}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-cream pt-4">
            <Link
              href={`/services/${service.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:text-botanical"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={getWhatsAppUrl(whatsappMessages.service(service.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-botanical underline decoration-gold/60 underline-offset-4 transition-colors hover:text-forest"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}
