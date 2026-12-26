import { OWNER_SERVICES_OPEN } from "@/lib/site";

/* What a message can be about. /contact?about=repair opens the form on that
   choice, and the label is what arrives in the mail. */
export const TOPICS: Record<string, { label: string; hint?: string }> = {
  repair: { label: "A repair where I rent", hint: "For people who rent through Erga" },
  lease: { label: "My lease or a payment", hint: "For people who rent through Erga" },
  electrical: { label: "A question about electrical work", hint: "To book a visit, use the booking page" },
  ...(OWNER_SERVICES_OPEN && {
    management: { label: "Property management", hint: "For owners who want a proposal" },
  }),
  other: { label: "Something else" },
};

export const isTopic = (value: unknown): value is string =>
  typeof value === "string" && Object.hasOwn(TOPICS, value);

export const contactHref = (topic?: "repair" | "lease" | "electrical" | "other") =>
  topic ? `/contact?about=${topic}` : "/contact";
