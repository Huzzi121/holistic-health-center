import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site-config";
import { servicesData } from "@/data/services";
import { articlesData } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/doctors",
    "/services",
    "/health-library",
    "/equipment",
    "/faqs",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.85,
  }));

  const serviceRoutes = servicesData.map((srv) => ({
    url: `${baseUrl}/services/${srv.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const articleRoutes = articlesData.map((article) => ({
    url: `${baseUrl}/health-library/${article.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}

