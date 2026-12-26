import { CALLOUT_FEE } from "@/lib/electrical";
import { OWNER_SERVICES_OPEN } from "@/lib/site";

type Faq = { q: string; a: string };

const ELECTRICAL_FAQS: Faq[] = [
  {
    q: "How do I book an electrician?",
    a: "Use the booking page or send us a WhatsApp message. We reply within one business day to confirm a time. If it is urgent, say so.",
  },
  {
    q: "What does a callout cost?",
    a: `${CALLOUT_FEE}, and you pay it only if you decline the quote after the inspection. If you go ahead with the work, there is no separate callout fee.`,
  },
  {
    q: "Which areas do you cover?",
    a: "Alberton and its suburbs first, such as Brackendowns, Brackenhurst, Meyersdal and New Redruth, and the rest of Gauteng. Give your suburb when you book, and we tell you if it is too far.",
  },
  {
    q: "Can you arrange a Certificate of Compliance?",
    a: "Yes. We arrange it from start to finish. A qualified, registered person inspects and tests the installation, and issues the certificate once it passes. Repairs are quoted first and need your approval.",
  },
];

/* Also shown on the tenant page. */
export const TENANT_FAQS: Faq[] = [
  {
    q: "I rent through Erga. How do I report a repair?",
    a: "Use the contact form and choose the repair option. Give the address, what is wrong and since when. We reply within one business day.",
  },
  {
    q: "Can I email my documents?",
    a: "Please do not send identity or bank documents by email. Ask us first, and we tell you how to hand them over.",
  },
  OWNER_SERVICES_OPEN
    ? {
        q: "How do I apply to rent a property?",
        a: "Send us a message through the contact page. We reply within one business day. You will need proof of identity, income and current address, and a credit check is done with your consent.",
      }
    : {
        q: "Do you have homes to rent?",
        a: "Not at the moment. We are not taking rental applications.",
      },
];

const COMPANY_FAQS: Faq[] = [
  {
    q: "Is Erga a registered company?",
    a: "Yes. Erga Concepts (Pty) Ltd was incorporated in 2015 and is registered with the Companies and Intellectual Property Commission (CIPC).",
  },
];

/* Shown only while owner services are open. */
const OWNER_FAQS: Faq[] = [
  {
    q: "What does a managing agent do?",
    a: "A managing agent looks after a rental property for its owner: finding tenants, the lease, invoicing, collections, maintenance and a monthly report.",
  },
  {
    q: "How much do you charge for managing agent services?",
    a: "The management fee is 10% of the gross monthly rental collected. Contact us for a written proposal.",
  },
];

export const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  { title: "Electrical work", items: ELECTRICAL_FAQS },
  ...(OWNER_SERVICES_OPEN ? [{ title: "For owners", items: OWNER_FAQS }] : []),
  { title: "Renting", items: TENANT_FAQS },
  { title: "The company", items: COMPANY_FAQS },
];
