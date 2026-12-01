import Link from "next/link";
import { siteImages } from "@/config/site-images";
import { whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { FadeUp } from "@/components/animations/RevealText";
import { BotanicalFlourish } from "@/components/animations/BotanicalFlourish";
import { SiteImage } from "@/components/images/SiteImage";
import { cn } from "@/lib/utils";

interface FinalCTASectionProps {
  headline?: string;
  subcopy?: string;
  whatsappMessage?: string;
  tone?: "forest" | "ivory";
}

export function FinalCTASection({
  headline = "Your Journey Towards Better Wellbeing Starts Here.",
  subcopy = "Message Holistic Health Curative on WhatsApp for consultations or clinic enquiries in Abbottabad.",
  whatsappMessage = whatsappMessages.appointment,
  tone = "forest",
}: FinalCTASectionProps) {
  const isIvory = tone === "ivory";

  return (
    <section
      className={cn(
        "relative overflow-hidden py-20 sm:py-24 lg:py-28",
        isIvory ? "bg-ivory/[0.76] text-forest" : "bg-forest/[0.84] text-ivory"
      )}
    >
      {!isIvory && (
        <>
          <div className="pointer-events-none absolute inset-0 opacity-15">
            <SiteImage
              src={siteImages.backgrounds.botanical}
              alt=""
              sizes="100vw"
              className="h-full w-full"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-forest-deep/80 via-forest/75 to-forest-deep/85"
          />
        </>
      )}

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <FadeUp>
          <p
            className={cn(
              "eyebrow-label",
              isIvory ? "text-botanical" : "text-gold-light"
            )}
          >
            Personal Consultation Desk
          </p>
          <BotanicalFlourish
            className="mx-auto my-5 max-w-xs"
            tone={isIvory ? "forest" : "ivory"}
          />
          <h2
            className={cn(
              "font-editorial text-4xl font-normal leading-[1.1] sm:text-5xl lg:text-6xl",
              isIvory ? "text-forest" : "text-ivory"
            )}
          >
            {headline}
          </h2>
          <p
            className={cn(
              "mx-auto mt-5 max-w-xl text-base leading-relaxed",
              isIvory ? "text-charcoal/80" : "text-ivory/80"
            )}
          >
            {subcopy}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton
              message={whatsappMessage}
              label="Request Appointment on WhatsApp"
              variant={isIvory ? "forest" : "gold"}
              size="lg"
              magnetic
            />
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center justify-center rounded-full border px-7 py-4 text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                isIvory
                  ? "border-forest/35 text-forest hover:bg-forest hover:text-ivory"
                  : "border-ivory/30 text-ivory hover:border-gold-light hover:text-gold-light"
              )}
            >
              Clinic Details
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
