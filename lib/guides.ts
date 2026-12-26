import { OWNER_SERVICES_OPEN, OWNER_SERVICE_GUIDES } from "@/lib/site";

/* Printable guides, shown at /downloads/<slug>. The rules and time limits for
   leases and deposits were checked on 25 Dec 2026 against the Rental Housing
   Act (sections 4A to 5) and section 14 of the Consumer Protection Act. */

type Item = string | { label: string; detail?: string };

export type Guide = {
  slug: string;
  group: "tenant" | "owner";
  /** One line for lists of guides */
  summary: string;
  title: string;
  subtitle: string;
  intro: string;
  /** Boxes to tick instead of bullets */
  checklist?: boolean;
  sections: { heading: string; items: Item[] }[];
  footer?: string;
  /** Who signs the printed copy */
  sign?: string[];
};

const ALL: Guide[] = [
  {
    slug: "tenant-checklist",
    checklist: true,
    group: "tenant",
    summary: "What to do before and on the day.",
    title: "Tenant Move-In Checklist",
    subtitle: "Complete this checklist before and on your moving day",
    intro:
      "This checklist is designed to ensure a smooth, well-documented move-in experience for all new Erga Properties tenants. Please complete each step and retain a signed copy for your records.",
    sections: [
      {
        heading: "Before Moving In",
        items: [
          { label: "Signed lease agreement received and retained", detail: "Keep a physical and digital copy" },
          { label: "Deposit paid and receipt obtained", detail: "Receipt must reference lease and property address" },
          { label: "First month's rent paid", detail: "Pro-rata if moving in mid-month" },
          { label: "Certified copy of SA ID / passport submitted to Erga" },
          { label: "Proof of income / employment letter on file with Erga" },
          { label: "Utility account transfer / application submitted", detail: "Electricity and water. Confirm with Erga which apply" },
          { label: "Home contents insurance arranged (recommended)", detail: "Erga's building insurance does not cover tenant contents" },
          { label: "Contact details updated with Erga office", detail: "Cell number, email, emergency contact" },
        ],
      },
      {
        heading: "On Moving Day",
        items: [
          { label: "Joint ingoing inspection completed with Erga representative", detail: "Both parties sign the inspection report" },
          { label: "Inspection report signed and copy retained", detail: "Documents pre-existing defects and condition of all fixtures" },
          { label: "Meter readings recorded and photographed", detail: "Electricity and water. Date-stamp the photos" },
          { label: "All keys, remotes and access cards received", detail: "Count and sign acknowledgement form" },
          { label: "Parking bay / garage allocation confirmed in writing" },
          { label: "Property rules and regulations document received and signed" },
          { label: "Emergency contact numbers saved", detail: "Erga office: info@erga.co.za | Maintenance reporting channel confirmed" },
        ],
      },
      {
        heading: "Within Your First Week",
        items: [
          { label: "Report any maintenance issues not noted in the inspection", detail: "Use the Erga maintenance reporting channel within 7 days" },
          { label: "Test all appliances and fixtures (stove, geysers, taps, lights)" },
          { label: "Confirm refuse collection day with Erga or building management" },
          { label: "Update your postal address with banks, SARS, and other institutions" },
          { label: "Confirm debit order or payment method for monthly rent", detail: "Rent is due by the 1st of each month. Late payment attracts interest" },
          { label: "Read and familiarise yourself with the Tenant Code of Conduct" },
        ],
      },
    ],
    sign: ["Tenant", "For Erga"],
  },

  {
    slug: "tenant-code-of-conduct",
    group: "tenant",
    summary: "What is expected of everyone who rents.",
    title: "Tenant Code of Conduct",
    subtitle: "Standards and responsibilities for all Erga Properties tenants",
    intro:
      "This Code of Conduct forms part of your lease agreement. It sets out the standards of behaviour and responsibilities expected of all tenants occupying Erga Properties managed units. Non-compliance may result in formal action in terms of the Rental Housing Act No. 50 of 1999.",
    sections: [
      {
        heading: "1. Rental Payments",
        items: [
          "Rent is due on or before the 1st of each calendar month.",
          "Payments must be made via EFT to the Erga Properties account. Cash is not accepted.",
          "Proof of payment must be sent to info@erga.co.za immediately after payment.",
          "Late payment attracts interest at the rate specified in your lease.",
          "Repeated late payment is a breach of the lease agreement.",
        ],
      },
      {
        heading: "2. Care of the Property",
        items: [
          "The tenant is responsible for keeping the property in good, clean condition.",
          "Fair wear and tear is accepted; damage beyond fair wear and tear will be charged against the deposit.",
          "No nails, screws or hooks may be inserted into walls without written consent from Erga.",
          "No alterations, additions or renovations may be made without prior written approval.",
          "Gardens and outdoor areas (where applicable) must be maintained to a reasonable standard.",
        ],
      },
      {
        heading: "3. Neighbours and Noise",
        items: [
          "Tenants must not disturb neighbours with excessive noise at any time.",
          "Quiet hours are enforced: 22:00 to 07:00 on weekdays, 23:00 to 08:00 on weekends.",
          "Music, televisions and gatherings must be kept at a reasonable volume.",
          "Repeated noise complaints will constitute a lease breach.",
        ],
      },
      {
        heading: "4. Pets",
        items: [
          "No pets are permitted without prior written consent from Erga Properties.",
          "Where pets are permitted, the tenant accepts full responsibility for any damage caused.",
          "An additional pet deposit may be required.",
          "Pets must not cause a nuisance to other occupants or neighbours.",
        ],
      },
      {
        heading: "5. Subletting and Visitors",
        items: [
          "The property may not be sublet, in whole or in part, without written consent from Erga.",
          "The tenant may not list the property on Airbnb or any short-stay platform.",
          "Visitors may stay for a maximum of 14 consecutive days without written approval.",
          "Long-term guests must be added to the lease agreement.",
        ],
      },
      {
        heading: "6. Maintenance and Reporting",
        items: [
          "Tenants must report maintenance issues promptly via the designated Erga channel.",
          "Emergency maintenance (burst pipes, electrical faults) must be reported immediately.",
          "Tenants must allow authorised Erga contractors access to the property upon reasonable notice (24 hours except in emergencies).",
          "Tenants are responsible for: replacing light bulbs, unblocking drains (minor), and keeping the property pest-free in day-to-day living.",
        ],
      },
      {
        heading: "7. Vacating the Property",
        items: [
          "Written notice must be given as per the lease agreement (minimum one calendar month).",
          "The property must be returned in the condition it was received, subject to fair wear and tear.",
          "An outgoing inspection will be conducted jointly with an Erga representative.",
          "All keys, remotes and access devices must be returned on the last day of the lease.",
          "If nothing is owed, the deposit and its interest are paid back within 7 days after the lease ends.",
          "If repairs or unpaid amounts are deducted, the balance is paid back within 14 days after the property is handed back, and you can see the receipts.",
          "If you do not respond to a request for the outgoing inspection, the balance is paid back within 21 days after the lease ends.",
        ],
      },
    ],
    footer: "I have read and understood this Code of Conduct.",
    sign: ["Tenant"],
  },

  {
    slug: "property-rules",
    group: "tenant",
    summary: "How the property and shared spaces are used.",
    title: "Property Rules",
    subtitle: "General rules governing the use of all Erga Properties managed units",
    intro:
      "These rules apply to all occupants, whether tenants, owners or their guests, in Erga Properties managed buildings and complexes. They exist to maintain a safe, orderly, and well-maintained environment for all residents.",
    sections: [
      {
        heading: "Parking",
        items: [
          "Each unit is allocated one parking bay as specified in the lease.",
          "Visitor parking bays are reserved for visitors only and may not be used by tenants.",
          "No vehicle repairs or major maintenance may be carried out in parking areas.",
          "Inoperable or abandoned vehicles will be towed at the owner's expense.",
          "No caravans, boats, or trailers may be parked without prior written permission.",
        ],
      },
      {
        heading: "Common Areas",
        items: [
          "Common areas (hallways, gardens, laundry rooms) must be kept clear at all times.",
          "No personal items (furniture, bicycles, boxes) may be stored in common areas.",
          "Common area facilities are shared. Leave them clean and in good condition after use.",
          "Children playing in common areas must be supervised by an adult.",
        ],
      },
      {
        heading: "Security",
        items: [
          "Perimeter gates and entrance doors must not be left open or propped.",
          "Do not grant access to unfamiliar individuals via intercom systems.",
          "Report any suspicious activity to Erga Properties and, where necessary, to SAPS.",
          "Lost access cards or keys must be reported immediately. Replacement costs are for the tenant's account.",
        ],
      },
      {
        heading: "Waste and Recycling",
        items: [
          "All refuse must be placed in the designated refuse area on the morning of collection day.",
          "Refuse bags must be tied before placement.",
          "No refuse may be left in common areas, corridors, or outside unit doors.",
          "Bulky items (furniture, appliances) must be arranged for separate collection. Contact Erga.",
        ],
      },
      {
        heading: "Fire Safety",
        items: [
          "No open fires or braais (unless a designated braai area exists at the property).",
          "Fire exits must not be obstructed at any time.",
          "Smoke alarms must not be tampered with or removed.",
          "Report any fire safety concerns to Erga Properties immediately.",
        ],
      },
      {
        heading: "Alterations and Fixtures",
        items: [
          "No structural or cosmetic alterations may be made to any unit without written consent.",
          "No satellite dishes, security bars, or external fittings may be installed without approval.",
          "Approved alterations become part of the property unless specifically agreed otherwise in writing.",
        ],
      },
    ],
    footer: "These rules are binding on all tenants and occupants.",
    sign: ["Tenant"],
  },

  {
    slug: "managing-agent-guide",
    group: "owner",
    summary: "What we do for owners, and what it costs.",
    title: "Managing Agent: What to Expect",
    subtitle: "A plain-language guide for property owners working with Erga Properties",
    intro:
      "Appointing a professional managing agent is one of the most important decisions a property owner can make. This guide explains exactly how Erga Properties operates as your managing agent: our scope, responsibilities, reporting process, and what you can expect from day one.",
    sections: [
      {
        heading: "What a Managing Agent Does",
        items: [
          { label: "Tenant sourcing and vetting", detail: "Credit checks, employment verification, rental history. Erga handles the full vetting process so you don't have to." },
          { label: "Lease administration", detail: "Erga drafts, signs, and manages all lease agreements in compliance with the Rental Housing Act." },
          { label: "Rental collection", detail: "Monthly invoicing, EFT collection, and arrears management. You receive your net rental on or before a fixed payment date each month." },
          { label: "Maintenance coordination", detail: "Tenant maintenance requests are received, assessed, and coordinated with approved contractors. You are notified and approve major repairs." },
          { label: "Financial reporting", detail: "You receive a monthly income and expenditure statement, showing rent received, deductions, and your net payment." },
          { label: "Tenant relations", detail: "Erga is the primary contact for all tenant queries, complaints, and communication. You can step back entirely if you choose." },
        ],
      },
      {
        heading: "The Fee Structure",
        items: [
          { label: "Management fee", detail: "10% of the gross monthly rental collected. This fee is deducted before your net rental is paid to you." },
          { label: "Tenant placement fee", detail: "One month's gross rental (once-off, charged when a new tenant is successfully placed)." },
          { label: "Maintenance markup", detail: "Erga does not mark up contractor invoices. You pay the contractor rate. Erga's coordination is included in the management fee." },
          { label: "No hidden fees", detail: "All fees are set out in your managing agent mandate. Erga will not deduct any amount not agreed to in writing." },
        ],
      },
      {
        heading: "Your Monthly Report",
        items: [
          "Issued by the 7th of each month for the preceding month.",
          "Shows: opening balance, rent invoiced, rent collected, arrears, maintenance costs, management fee, net payment to owner.",
          "Sent to your email on file. Electronic copies retained for 5 years.",
          "Annual summary provided for tax and audit purposes.",
        ],
      },
      {
        heading: "Maintenance: Your Approvals",
        items: [
          "Routine maintenance (under R500): Erga resolves immediately and reports to you.",
          "Mid-range maintenance (R500–R3,000): Erga obtains a quote and sends to you for approval before proceeding.",
          "Major maintenance (over R3,000): Two quotes obtained. Your written approval required before any work proceeds.",
          "Emergency maintenance: Erga acts to prevent further damage regardless of cost, and notifies you immediately.",
        ],
      },
      {
        heading: "The Mandate and Your Rights",
        items: [
          "A formal managing agent mandate is signed before Erga commences management.",
          "The mandate sets out the duration, fees, and both parties' obligations.",
          "You retain ownership and final decision-making authority on all matters.",
          "Either party may terminate the mandate with one month's written notice (or as per agreed terms).",
          "On termination, Erga will provide a full handover of all documentation, keys, and financial records within 7 business days.",
        ],
      },
    ],
    footer:
      "For questions about this guide or to discuss a managing agent mandate, contact us at info@erga.co.za or visit www.erga.co.za/contact.",
  },

  {
    slug: "rental-application-checklist",
    checklist: true,
    group: "tenant",
    summary: "What to have ready before you apply.",
    title: "Rental Application Checklist",
    subtitle: "What to have ready when you apply to rent an Erga Properties managed unit",
    intro:
      "Use this list to get ready. Please do not send any of these documents by email or WhatsApp. After a viewing, Erga will tell you which ones are needed and how to hand them over safely.",
    sections: [
      {
        heading: "Identity Documents",
        items: [
          { label: "Certified copy of South African ID (green bar-coded or smart card)", detail: "Certified within the last 3 months by a Commissioner of Oaths" },
          { label: "If not SA citizen: Certified copy of valid passport + work / residence permit", detail: "Permit must be valid for the intended duration of the lease" },
        ],
      },
      {
        heading: "Proof of Income",
        items: [
          { label: "3 most recent payslips", detail: "Must show employer name, employee name, salary and deductions" },
          { label: "Most recent 3 months' bank statements", detail: "Stamped or official PDF from your bank. Salary credits must be visible" },
          { label: "If self-employed: 6 months' bank statements + most recent annual financial statements or management accounts" },
          { label: "Letter of employment on company letterhead", detail: "Confirming position, start date, and gross monthly salary; signed by HR or line manager" },
        ],
      },
      {
        heading: "Rental History",
        items: [
          { label: "Previous landlord reference letter (if applicable)", detail: "Contact details of your previous landlord will be verified" },
          { label: "Most recent lease agreement (if available)", detail: "Helps confirm rental payment history and previous address" },
        ],
      },
      {
        heading: "Credit and Consent",
        items: [
          { label: "Signed credit check consent form", detail: "Provided by Erga. It authorises a credit bureau check via TransUnion or Experian" },
          { label: "Signed POPIA consent form", detail: "Provided by Erga. It authorises processing of personal information for the purpose of this application" },
        ],
      },
      {
        heading: "Other (where applicable)",
        items: [
          { label: "Company registration documents", detail: "If leasing in the name of a business entity" },
          { label: "Guarantor documents", detail: "If a guarantor is required: ID, proof of income, and signed suretyship form" },
          { label: "Pet documentation", detail: "If a pet is to be kept on the premises: type, breed, and vaccinations" },
        ],
      },
    ],
    footer:
      "To enquire about a property, email info@erga.co.za with your name, number and the property you are interested in. Do not attach identity, income or bank documents.",
  },

  {
    slug: "lease-renewal-guide",
    group: "tenant",
    summary: "What happens when a lease comes to its end.",
    title: "Lease Renewal Guide",
    subtitle: "Understanding your rights and obligations at lease renewal under South African law",
    intro:
      "When your fixed-term lease approaches its end, both you and your landlord have specific rights and obligations under the Rental Housing Act No. 50 of 1999 and the Consumer Protection Act No. 68 of 2008. This guide explains what to expect and how to handle the renewal process.",
    sections: [
      {
        heading: "Notice Periods",
        items: [
          { label: "Notice from the landlord", detail: "Where the Consumer Protection Act applies, the landlord writes to you between 40 and 80 business days before the lease ends. The letter says what would change and what your options are." },
          { label: "Notice from you", detail: "Where the Consumer Protection Act applies, you may end the lease at any time with 20 business days' written notice. Before the end date, a reasonable cancellation charge can apply." },
          { label: "If nobody gives notice", detail: "The lease carries on from month to month on the same terms." },
          { label: "Ending a month-to-month lease", detail: "Either side gives at least one month's written notice." },
        ],
      },
      {
        heading: "Rental Escalation",
        items: [
          { label: "CPI-linked escalation", detail: "Rental escalations are typically linked to the Consumer Price Index (CPI). Erga will inform you of the proposed increase in writing." },
          { label: "Unfair increases", detail: "The Rental Housing Tribunal can rule on rent that is exploitative." },
          { label: "If you dispute the increase", detail: "You may take the dispute to the Rental Housing Tribunal in your province. It is free, and you do not need an attorney." },
          { label: "Fixed escalation clause", detail: "If your lease specifies a fixed escalation percentage, that rate applies and cannot be changed without your written consent." },
        ],
      },
      {
        heading: "Your Renewal Options",
        items: [
          "Accept the new terms and sign a renewed lease agreement.",
          "Negotiate the rental or other lease terms with Erga (on behalf of the owner).",
          "Give notice to vacate and find alternative accommodation.",
          "Convert to month-to-month and remain while you search for alternatives.",
        ],
      },
      {
        heading: "Deposit at Renewal",
        items: [
          "Your deposit carries over at renewal. It stays invested in an interest-bearing account.",
          "The interest on your deposit is yours, and is paid out at the end of the tenancy. You may ask for proof of it during the lease.",
          "An additional deposit top-up may be requested if the rental has increased significantly. This must be agreed to in writing.",
        ],
      },
      {
        heading: "Renewal Process with Erga",
        items: [
          "Erga will contact you at least 60 days before your lease end date to discuss renewal.",
          "A written renewal proposal (new terms, rental, duration) will be emailed to you.",
          "You have 10 business days to accept, counter, or give notice to vacate.",
          "Once agreed, a new lease is signed electronically or in person.",
          "If no response is received, the lease converts to month-to-month automatically.",
        ],
      },
      {
        heading: "Useful Contacts",
        items: [
          { label: "Erga Properties", detail: "info@erga.co.za | www.erga.co.za" },
          { label: "Gauteng Rental Housing Tribunal", detail: "011 630 5036" },
          { label: "National Consumer Commission", detail: "012 065 1940 | thencc.org.za" },
          { label: "Legal Aid South Africa", detail: "0800 110 110 (toll-free) | legal-aid.co.za" },
        ],
      },
    ],
    footer:
      "This guide is provided for information purposes only and does not constitute legal advice. For specific legal queries, consult a qualified attorney or contact Legal Aid South Africa.",
  },
];

/* Guides about letting and management are left out while those services are off. */
export const GUIDES = OWNER_SERVICES_OPEN
  ? ALL
  : ALL.filter((guide) => !OWNER_SERVICE_GUIDES.includes(guide.slug));

export const guideBySlug = (slug: string) => GUIDES.find((guide) => guide.slug === slug);
