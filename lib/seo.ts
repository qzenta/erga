import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const BASE = "https://www.erga.co.za";

/* Title, description, address and share card for one page. Search results cut
   titles near 60 characters and descriptions near 155. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_ZA",
      type: "website",
      images: [{ url: "/logo/share.png", width: 1200, height: 630, alt: "Erga: electrical services for homes and businesses" }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const BUSINESS_ID = `${BASE}/#business`;

/* Facts about the company for search engines. Only what the site itself says. */
export const businessData = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  "@id": BUSINESS_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: BASE,
  email: SITE.email,
  logo: `${BASE}/logo/erga.png`,
  foundingDate: "2015",
  image: `${BASE}/images/electrical/electrician-ladder.jpg`,
  address: { "@type": "PostalAddress", addressLocality: "Alberton", addressRegion: "Gauteng", addressCountry: "ZA" },
  areaServed: { "@type": "AdministrativeArea", name: "Gauteng" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
};

export const serviceData = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `${BASE}${path}`,
  areaServed: { "@type": "AdministrativeArea", name: "Gauteng" },
  provider: { "@id": BUSINESS_ID },
});

export const breadcrumbData = (crumbs: { label: string; href?: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.label,
    ...(crumb.href && { item: `${BASE}${crumb.href}` }),
  })),
});
