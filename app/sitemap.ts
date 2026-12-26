import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/electrical";
import { GUIDES } from "@/lib/guides";
import { BASE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/electrical",
    ...SERVICES.map((service) => `/electrical/${service.slug}`),
    "/book",
    "/services",
    "/contact",
    "/about",
    "/faqs",
    "/resources",
    "/calculator",
    ...GUIDES.map((guide) => `/downloads/${guide.slug}`),
    "/privacy",
    "/terms",
    "/cookies",
  ];

  return paths.map((path) => ({
    url: `${BASE}${path}`,
  }));
}
