import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coreHomepageServices } from "@/data/services";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { FadeUp } from "@/components/animations/RevealText";
import { ScrollFloat } from "@/components/animations/ScrollFloat";

export function CoreServicesSection() {
  const featuredPair = coreHomepageServices.slice(0, 2);
  const editorialQuartet = coreHomepageServices.slice(2, 6);

  return (
    <section
      id="core-services"
      className="relative overflow-hidden bg-ivory/[0.76] pb-20 pt-8 text-charcoal sm:pb-24 sm:pt-10 lg:pb-28 lg:pt-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <FadeUp className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="eyebrow-label text-botanical">Core Services</p>
            <h2 className="mt-3 font-editorial text-4xl font-normal leading-[1.08] text-forest sm:text-5xl lg:text-[3.3rem]">
              Six pillars of{" "}
              <em className="italic text-botanical">integrative care</em>
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-forest/30 bg-clean-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-all duration-300 hover:border-forest hover:bg-forest hover:text-ivory lg:self-auto"
          >
            <span>All Disciplines</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        {/* Row 1: Asymmetric Wide Duo */}
        <div className="mt-10 grid gap-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ServiceCard service={featuredPair[0]} index={0} featured compact />
          </div>
          <div className="lg:col-span-5">
            <ScrollFloat offset={14} className="h-full">
              <ServiceCard
                service={featuredPair[1]}
                index={1}
                featured
                compact
              />
            </ScrollFloat>
          </div>
        </div>

        {/* Row 2: Staggered Editorial Quartet with Gentle Scroll Drift */}
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {editorialQuartet.map((srv, idx) => (
            <div
              key={srv.slug}
              className={idx % 2 === 1 ? "lg:mt-8" : undefined}
            >
              <ScrollFloat
                offset={idx % 2 === 1 ? 14 : -8}
                className="h-full"
              >
                <ServiceCard service={srv} index={idx + 2} compact />
              </ScrollFloat>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
