import { OWNER_SERVICES_OPEN } from "@/lib/site";

type Faq = { q: string; a: string };

const always: Faq[] = [
  {
    q: "How do I book an electrician?",
    a: "Use the booking page or send us a WhatsApp message. We confirm a time within one business day. If it is urgent, say so.",
  },
  {
    q: "What does a callout cost?",
    a: "R450, and you pay it only if you decline the quote after the inspection. If you go ahead with the work, there is no separate callout fee.",
  },
  {
    q: "Can you arrange a Certificate of Compliance?",
    a: "Yes. We arrange it from start to finish. A qualified, registered person inspects and tests the installation, and issues the certificate once it passes. Repairs are quoted first and need your approval.",
  },
  {
    q: "I rent through Erga. How do I report a repair?",
    a: "Send a message through the contact page and choose Tenant Enquiry. Give the address, what is wrong and since when.",
  },
  {
    q: "Is Erga a registered company?",
    a: "Yes. Erga Concepts (Pty) Ltd was incorporated in 2015 and is registered with the Companies and Intellectual Property Commission (CIPC).",
  },
];

/* Letting and rental management questions, shown only while those services are open. */
const ownerServices: Faq[] = [
  {
    q: "How do I apply to rent a property?",
    a: "Send us a message through the contact page and choose Tenant Enquiry. We respond within 1 business day. Please do not send identity or bank documents by email.",
  },
  {
    q: "What does a managing agent do?",
    a: "A managing agent handles all aspects of property management on behalf of the owner — including tenant sourcing, lease administration, invoicing, collections, maintenance coordination, and monthly reporting.",
  },
  {
    q: "How much do you charge for managing agent services?",
    a: "The management fee is 10% of the gross monthly rental collected. Contact us for a written proposal.",
  },
  {
    q: "What is required to sign a lease?",
    a: "You will need proof of identity, income and current address, and a credit check is done with your consent. We tell you how to hand documents over safely. Please do not email them.",
  },
];

export const faqs: Faq[] = OWNER_SERVICES_OPEN ? [...always, ...ownerServices] : always;
