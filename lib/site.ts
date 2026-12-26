export const SITE = {
  name: "Erga Electrical Services",
  legalName: "Erga Concepts (Pty) Ltd",
  tradingAs: "Erga Properties",
  email: "info@erga.co.za",
  whatsappNumber: "27650775630",
} as const;

/* The person who handles privacy requests. The privacy page names them once this
   is filled in, and says nothing while it is empty. */
export const INFORMATION_OFFICER: string = "Daniel Amoah";

/* Letting, rental management and rent collection for property owners.
   Off until Erga Concepts (Pty) Ltd holds a Fidelity Fund Certificate from the
   Property Practitioners Regulatory Authority. Setting this to true brings back
   the owner pages, the fee, the owner guide, the owner questions and the menu
   wording. Before doing that, add the certificate statement to the site. */
export const OWNER_SERVICES_OPEN: boolean = false;

/* Printable guides that belong to those services. */
export const OWNER_SERVICE_GUIDES = ["managing-agent-guide", "rental-application-checklist"];

export const whatsappLink = (msg = "Hi Erga, I need an electrician. ") =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
export const mailLink = `mailto:${SITE.email}`;
