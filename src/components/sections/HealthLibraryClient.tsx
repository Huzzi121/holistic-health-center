"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import {
  articlesData,
  healthCategories,
  type HealthCategory,
} from "@/data/articles";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { cn } from "@/lib/utils";

export function HealthLibraryClient() {
  const searchParams = useSearchParams();
  const initialCategory = useMemo<"All" | HealthCategory>(() => {
    const catParam = searchParams.get("category");
    if (catParam && healthCategories.includes(catParam as HealthCategory)) {
      return catParam as HealthCategory;
    }
    return "All";
  }, [searchParams]);

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | HealthCategory
  >(initialCategory);
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articlesData.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      {/* Search + Category Filter Bar */}
      <div className="rounded-3xl border border-gold/25 bg-clean-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-warm-grey"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics (e.g., IBS, arthritis, sleep, nutrition)..."
              aria-label="Search Health Library articles"
              className="w-full rounded-full border border-gold/35 bg-ivory py-3 pl-11 pr-10 text-sm text-charcoal placeholder:text-warm-grey focus:border-botanical focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-warm-grey hover:text-forest"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.14em] text-warm-grey">
            Showing {filteredArticles.length} educational{" "}
            {filteredArticles.length === 1 ? "guide" : "guides"}
          </p>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all",
              selectedCategory === "All"
                ? "border-forest bg-forest text-ivory"
                : "border-gold/30 bg-ivory text-forest hover:border-botanical hover:text-botanical"
            )}
          >
            All Topics
          </button>
          {healthCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-all",
                  active
                    ? "border-forest bg-forest text-ivory"
                    : "border-gold/30 bg-ivory text-forest hover:border-botanical hover:text-botanical"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredArticles.length > 0 ? (
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-gold/25 bg-clean-white p-12 text-center">
          <p className="font-editorial text-3xl text-forest">
            No guides matched your search
          </p>
          <p className="mt-2 text-sm text-warm-grey">
            Try clearing your filter or searching another wellness topic.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-6 rounded-full border border-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-ivory"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
