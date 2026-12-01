"use client";

import { useState } from "react";
import { servicesData, type ServiceItem } from "@/data/services";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { cn } from "@/lib/utils";

const filterOptions: Array<"All" | ServiceItem["category"]> = [
  "All",
  "Core Pillar",
  "Therapeutic Discipline",
  "Beauty & Mindful Care",
];

export function ServicesCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ServiceItem["category"]
  >("All");

  const filteredServices =
    selectedCategory === "All"
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/25 pb-6">
        <div className="flex flex-wrap gap-2.5">
          {filterOptions.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all duration-300",
                  active
                    ? "border-forest bg-forest text-ivory shadow-sm"
                    : "border-gold/30 bg-clean-white text-forest hover:border-botanical hover:text-botanical"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium uppercase tracking-[0.14em] text-warm-grey">
          Showing {filteredServices.length} of {servicesData.length} disciplines
        </p>
      </div>

      {/* Grid */}
      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((srv, idx) => (
          <ServiceCard key={srv.slug} service={srv} index={idx} />
        ))}
      </div>
    </div>
  );
}

