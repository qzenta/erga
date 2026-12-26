import type { MetadataRoute } from "next";
import { BANNERS, bannerFor, type BannerKey } from "@/lib/banners";
import { SERVICES } from "@/lib/electrical";
import { GUIDES } from "@/lib/guides";
import { BASE } from "@/lib/seo";

/* The day the pages last changed in a way a reader would notice. Move it only
   then, or search engines stop trusting it. */
const CHANGED = "2026-12-26";

export default function sitemap(): MetadataRoute.Sitemap {
  const named = (keys: BannerKey[]): [string, BannerKey][] => keys.map((key) => [`/${key}`, key]);

  const pages: [string, BannerKey?][] = [
    ["/"],
    ["/electrical", "electrical"],
    ...SERVICES.map(({ slug }): [string, BannerKey] => [`/electrical/${slug}`, bannerFor(slug)]),
    ["/services", "tenants"],
    ...named(["book", "contact", "about", "faqs", "resources", "calculator"]),
    ...GUIDES.map(({ slug }): [string, BannerKey] => [`/downloads/${slug}`, bannerFor(slug)]),
    ...named(["privacy", "terms", "cookies"]),
  ];

  return pages.map(([path, picture]) => ({
    url: `${BASE}${path}`,
    lastModified: CHANGED,
    images: [`${BASE}${picture ? BANNERS[picture].src : "/images/electrical/electrician-ladder.jpg"}`],
  }));
}
