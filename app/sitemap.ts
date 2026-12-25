import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/electrical";

const BASE = "https://www.erga.co.za";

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
    "/privacy",
    "/terms",
    "/cookies",
  ];

  return paths.map((path) => ({
    url: `${BASE}${path}`,
  }));
}
