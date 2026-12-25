import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import { OWNER_SERVICES_OPEN, OWNER_SERVICE_GUIDES } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Tools & Resources | Erga Properties" },
  description:
    "Property calculators and printable guides for property owners and tenants in Gauteng.",
};

/* ─── Data ─────────────────────────────────────────────────────────────── */

const calculators = [
  {
    label: "Bond Calculator",
    desc: "Monthly repayments, total interest, and full amortisation chart.",
    href: "/calculator",
    hash: "",
  },
  {
    label: "Affordability Calculator",
    desc: "Based on your income and expenses — how much can the banks lend you?",
    href: "/calculator#affordability",
    hash: "affordability",
  },
  {
    label: "Rental Yield Estimator",
    desc: "Gross and net yield, cash flow after rates, levy, and management fees.",
    href: "/calculator#yield",
    hash: "yield",
  },
  {
    label: "Transfer Cost Calculator",
    desc: "Current SARS transfer duty, conveyancing fees, and deeds office levy.",
    href: "/calculator#transfer",
    hash: "transfer",
  },
];

const forms = [
  {
    label: "Maintenance Request",
    desc: "Report a repair at the property you rent through Erga. Choose Tenant Enquiry on the contact form.",
    href: "/contact",
    cta: "Submit Request",
    external: false,
  },
  {
    label: "WhatsApp Us Directly",
    desc: "Prefer a quick message? Chat with the Erga team on WhatsApp.",
    href: "https://wa.me/27650775630",
    cta: "Open WhatsApp",
    external: true,
  },
];

const downloads = [
  {
    title: "Tenant Move-In Checklist",
    description: "A step-by-step checklist covering everything a new tenant needs to do before and on moving day.",
    slug: "tenant-checklist",
    id: "tenant-application",
  },
  {
    title: "Tenant Code of Conduct",
    description: "Expected standards of behaviour and responsibilities for everyone who rents through Erga.",
    slug: "tenant-code-of-conduct",
    id: "lease-template",
  },
  {
    title: "Property Rules & Regulations",
    description: "General rules governing the use and occupation of Erga Properties residential and commercial units.",
    slug: "property-rules",
    id: undefined,
  },
  {
    title: "Managing Agent: What to Expect",
    description: "A plain-language guide for property owners on what a professional managing agent does and how Erga operates.",
    slug: "managing-agent-guide",
    id: "landlord-pack",
  },
  {
    title: "Rental Application Checklist",
    description: "What to have ready when you apply to rent an Erga property.",
    slug: "rental-application-checklist",
    id: undefined,
  },
  {
    title: "Lease Renewal Guide",
    description: "Understanding your rights and obligations when a lease comes up for renewal under South African law.",
    slug: "lease-renewal-guide",
    id: undefined,
  },
];

const availableDownloads = OWNER_SERVICES_OPEN
  ? downloads
  : downloads.filter((item) => !OWNER_SERVICE_GUIDES.includes(item.slug));

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function ToolsPage() {
  return (
    <>
      <PageBanner
        title="Tools & Resources"
        subtitle="Calculators, repair requests and printable guides in one place."
        image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1600&q=80&auto=format&fit=crop"
        imageAlt="Calculator and paperwork on a desk"
        breadcrumbs={[{ label: "Tools" }]}
      />

      {/* ── 1. Calculators ─────────────────────────────────────────────── */}
      <section id="calculators" className="bg-[#F8F8F6] border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeader
            label="Calculators"
            title="Run the numbers before you decide"
            sub="Four interactive calculators covering every stage of the property journey."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {calculators.map((c) => (
              <Link
                key={c.label}
                href={c.href}
                className="group flex flex-col bg-white border border-[#E5E7EB] hover:border-[#9A7B2F] p-6 transition-colors"
              >
                <div className="text-[#9A7B2F] mb-4">
                  <CalcIcon />
                </div>
                <h3 className="text-[16px] font-bold text-[#1B2A4A] mb-2 leading-snug group-hover:text-[#9A7B2F] transition-colors">
                  {c.label}
                </h3>
                <p className="text-[#1B2A4A]/60 text-sm leading-relaxed flex-1">{c.desc}</p>
                <span className="mt-5 text-[11px] uppercase tracking-widest text-[#9A7B2F] font-medium">
                  Open →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Forms ──────────────────────────────────────────────────── */}
      <section id="maintenance" className="bg-white border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeader
            label="Forms"
            title="Requests and enquiries"
            sub="Report a repair or send us a message."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-10">
            {forms.map((f) => (
              <div key={f.label} className="flex flex-col border border-[#E5E7EB] bg-white p-6">
                <div className="text-[#9A7B2F] mb-4">
                  <FormIcon />
                </div>
                <h3 className="text-[16px] font-bold text-[#1B2A4A] mb-2 leading-snug">{f.label}</h3>
                <p className="text-[#1B2A4A]/60 text-sm leading-relaxed flex-1">{f.desc}</p>
                <Link
                  href={f.href}
                  target={f.external ? "_blank" : undefined}
                  rel={f.external ? "noopener noreferrer" : undefined}
                  className="mt-5 inline-flex items-center justify-center px-5 py-2.5 bg-[#1B2A4A] text-white text-xs tracking-widest uppercase hover:bg-[#9A7B2F] transition-colors"
                >
                  {f.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Downloads ─────────────────────────────────────────────── */}
      <section id="downloads" className="bg-[#F8F8F6] border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <SectionHeader
            label="Downloads"
            title="Free templates & guides"
            sub="Printable checklists and guides."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-10">
            {availableDownloads.map((item) => (
              <div
                key={item.slug}
                id={item.id}
                className="flex flex-col border border-[#E5E7EB] bg-white p-7 hover:border-[#9A7B2F] transition-colors"
              >
                <div className="text-[#9A7B2F] mb-4">
                  <DownloadIcon />
                </div>
                <h3 className="text-[16px] font-bold text-[#1B2A4A] mb-2 leading-snug">{item.title}</h3>
                <p className="text-[#1B2A4A]/60 text-sm leading-relaxed flex-1">{item.description}</p>
                <Link
                  href={`/downloads/${item.slug}`}
                  className="mt-6 inline-flex items-center gap-2 bg-[#1B2A4A] text-white px-5 py-2.5 text-xs tracking-widest uppercase hover:bg-[#9A7B2F] transition-colors self-start"
                >
                  <DownloadIcon small />
                  View &amp; Print
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

/* ─── Sub-components ────────────────────────────────────────────────────── */

function SectionHeader({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <span className="block w-6 h-px bg-[#9A7B2F]" />
        <span className="text-[#9A7B2F] text-xs tracking-[0.25em] uppercase font-medium">{label}</span>
      </div>
      <h2 className="text-[26px] font-bold text-[#1B2A4A] mb-3">{title}</h2>
      <p className="text-[#1B2A4A]/60 max-w-2xl">{sub}</p>
    </div>
  );
}

function CalcIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="10" y2="10" />
      <line x1="14" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="10" y2="14" />
      <line x1="14" y1="14" x2="16" y2="14" />
      <line x1="8" y1="18" x2="10" y2="18" />
      <line x1="14" y1="18" x2="16" y2="18" />
    </svg>
  );
}

function FormIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="12" y2="17" />
    </svg>
  );
}

function DownloadIcon({ small }: { small?: boolean }) {
  const s = small ? 14 : 28;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={small ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
