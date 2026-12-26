/* The banner picture of each page. Two are photos of real work: electrical
   and db-boards-rewiring. The rest are drawings made for this site, so never
   describe one as our work. Every picture has one place on the site, so
   don't use one again elsewhere. Sources: docs/banner-pictures.md */

const banner = (name: string, alt: string, position = "50% 50%") => ({
  src: `/images/banners/${name}.jpg`,
  share: `/images/share/${name}.jpg`,
  alt,
  position,
});

export const BANNERS = {
  electrical: banner("electrical", "An electrician at an open supply cabinet, reaching for the main breaker", "60% 30%"),
  "fault-finding": banner("fault-finding", "Drawing of a magnifying glass over a break in a gold cable"),
  coc: banner("coc", "Drawing of an inspection checklist with three items ticked, beside a circuit tester"),
  "db-boards-rewiring": banner("db-boards-rewiring", "Open distribution board with red, white, blue and yellow cables", "62% 50%"),
  installations: banner("installations", "Drawing of three pendant lights above a wall socket and a light switch"),
  emergency: banner("emergency", "Drawing of a distribution board with the red main switch turned off"),
  book: banner("book", "Drawing of a calendar with one day marked in gold"),
  tenants: banner("tenants", "Drawing of house keys on a ring with a small house tag"),
  contact: banner("contact", "Drawing of an envelope and a message bubble joined by a gold cable"),
  about: banner("about", "Drawing of a toolbox with screwdrivers, pliers and a circuit tester"),
  faqs: banner("faqs", "Drawing of a gold cable bent into a question mark"),
  resources: banner("resources", "Drawing of a stack of guides with a model house on top and a torch beside it"),
  calculator: banner("calculator", "Drawing of a calculator, a model house and a few coins"),
  "tenant-checklist": banner("tenant-checklist", "Drawing of moving boxes, a lamp and a house key"),
  "tenant-code-of-conduct": banner("tenant-code-of-conduct", "Drawing of two front doors side by side with a lamp between them"),
  "property-rules": banner("property-rules", "Drawing of four houses inside a wall with a gold gate"),
  "lease-renewal-guide": banner("lease-renewal-guide", "Drawing of a house inside a gold loop that ends in an arrow"),
  privacy: banner("privacy", "Drawing of a closed padlock"),
  terms: banner("terms", "Drawing of a pen on a few printed pages"),
  cookies: banner("cookies", "Drawing of three biscuits, one with a bite taken out"),
  "not-found": banner("not-found", "Drawing of a plug lying in front of a wall socket"),
  error: banner("error", "Drawing of a light bulb that is switched off, beside a wall switch"),
} as const;

export type BannerKey = keyof typeof BANNERS;

/* Pages without a picture of their own, like the owner guides while they are
   off, use the tenants' one. */
export const bannerFor = (key: string): BannerKey =>
  Object.hasOwn(BANNERS, key) ? (key as BannerKey) : "tenants";
