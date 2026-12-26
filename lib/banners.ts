/* The banner picture of each page. "Photo" pictures show real jobs. The others
   are drawings made for this site, so none of them may be described as our work.
   Sources: docs/banner-pictures.md */

const photo = (name: string, alt: string, position = "50% 50%") => ({
  src: `/images/banners/${name}.jpg`,
  share: `/images/share/${name}.jpg`,
  alt,
  position,
});

export const BANNERS = {
  electrical: photo("electrical", "An electrician at an open supply cabinet, reaching for the main breaker", "60% 30%"),
  "fault-finding": photo("fault-finding", "Loose red, blue and yellow cable ends below an open board, before they are joined"),
  coc: photo("coc", "Drawing of an inspection checklist with three items ticked, beside a circuit tester"),
  "db-boards-rewiring": photo("db-boards-rewiring", "Open distribution board with red, white, blue and yellow cables", "62% 50%"),
  installations: photo("installations", "Drawing of three pendant lights above a wall socket and a light switch"),
  emergency: photo("emergency", "Drawing of a distribution board with the red main switch turned off"),
  book: photo("book", "Drawing of a calendar with one day marked in gold"),
  tenants: photo("tenants", "Drawing of house keys on a ring with a small house tag"),
  contact: photo("contact", "Drawing of an envelope and a message bubble joined by a gold cable"),
  about: photo("about", "An electrician joining cables in a main supply cabinet", "35% 40%"),
  faqs: photo("faqs", "Drawing of a gold cable bent into a question mark"),
  resources: photo("resources", "Drawing of a stack of guides with a model house on top and a torch beside it"),
  calculator: photo("calculator", "Drawing of a calculator, a model house and a few coins"),
  "tenant-checklist": photo("tenant-checklist", "Drawing of moving boxes, a lamp and a house key"),
  "tenant-code-of-conduct": photo("tenant-code-of-conduct", "Drawing of two front doors side by side with a lamp between them"),
  "property-rules": photo("property-rules", "Drawing of four houses inside a wall with a gold gate"),
  "lease-renewal-guide": photo("lease-renewal-guide", "Drawing of a house inside a gold loop that ends in an arrow"),
  privacy: photo("privacy", "Drawing of a closed padlock"),
  terms: photo("terms", "Drawing of a pen on a few printed pages"),
  cookies: photo("cookies", "Drawing of three biscuits, one with a bite taken out"),
  "not-found": photo("not-found", "Drawing of a plug lying in front of a wall socket"),
  error: photo("error", "Drawing of a row of breakers with one switched off"),
} as const;

export type BannerKey = keyof typeof BANNERS;

/* Pages without a picture of their own, like the owner guides while they are
   off, use the tenants' one. */
export const bannerFor = (key: string): BannerKey =>
  Object.hasOwn(BANNERS, key) ? (key as BannerKey) : "tenants";
