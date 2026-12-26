import type { Metadata } from "next";
import { BANNERS, type BannerKey } from "@/lib/banners";
import { AREAS } from "@/lib/electrical";
import { SITE } from "@/lib/site";

export const BASE = "https://www.erga.co.za";

/* Title, description, address and share card for one page. Search results cut
   titles near 60 characters and descriptions near 155. */
export function pageMeta({
  title,
  description,
  path,
  picture,
}: {
  title: string;
  description: string;
  path: string;
  /** The page's banner, also used on its share card */
  picture?: BannerKey;
}): Metadata {
  const image = {
    url: picture ? BANNERS[picture].share : "/logo/share.png",
    width: 1200,
    height: 630,
    alt: picture ? `Erga. ${BANNERS[picture].alt}` : "Erga: electrical services for homes and businesses",
  };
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
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const BUSINESS_ID = `${BASE}/#business`;

const areaServed = [
  { "@type": "City", name: "Alberton" },
  ...AREAS.near.map((name) => ({ "@type": "Place", name: `${name}, Alberton` })),
  { "@type": "AdministrativeArea", name: "Gauteng" },
];

/* Facts about the company for search engines. Only what the site itself says. */
const businessData = {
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
  areaServed,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
};

export const siteData = {
  "@context": "https://schema.org",
  "@graph": [
    businessData,
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: BASE,
      name: "Erga",
      alternateName: [SITE.name, SITE.tradingAs, SITE.legalName],
      inLanguage: "en-ZA",
      publisher: { "@id": BUSINESS_ID },
    },
  ],
};

export const serviceData = (name: string, description: string, path: string, picture: BannerKey) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: `${BASE}${path}`,
  image: `${BASE}${BANNERS[picture].src}`,
  areaServed,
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
