import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { whatsappMessages } from "@/config/whatsapp";
import { WhatsAppButton } from "@/components/buttons/WhatsAppButton";
import { BotanicalFlourish } from "@/components/animations/BotanicalFlourish";

export default function NotFound() {
  return (
    <section className="flex min-h-[82vh] items-center justify-center bg-ivory/[0.76] px-5 pb-20 pt-32 text-center">
      <div className="max-w-xl">
        <p className="eyebrow-label text-botanical">Page Not Found</p>
        <BotanicalFlourish className="mx-auto my-5 max-w-xs" />
        <h1 className="font-editorial text-6xl font-normal text-forest sm:text-7xl">
          404
        </h1>
        <p className="mt-4 font-editorial text-2xl text-charcoal sm:text-3xl">
          This path leads outside our botanical sanctuary.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-warm-grey sm:text-base">
          The page you are looking for may have moved or been updated. Return to
          the Holistic Health Curative homepage or message our team directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-forest/35 bg-clean-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
          <WhatsAppButton
            message={whatsappMessages.general}
            label="Message Clinic"
            variant="primary"
            size="md"
          />
        </div>
      </div>
    </section>
  );
}

