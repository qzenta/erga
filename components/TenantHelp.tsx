import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Button from "@/components/ui/Button";

const needs = [
  {
    title: "Report a repair",
    body: "Tell us the address, what is wrong and since when. Choose Tenant Enquiry on the form.",
    href: "/contact",
    cta: "Send a repair request",
  },
  {
    title: "Something electrical",
    body: "Sparks, a burning smell or shocks: switch off at the main board if you can reach it safely, keep away, then book and say it is an emergency.",
    href: "/electrical#booking",
    cta: "Book an electrician",
  },
  {
    title: "Your lease or a payment",
    body: "Ask us in writing so that you have a record. Please do not send identity or bank documents by email.",
    href: "/contact",
    cta: "Ask a question",
  },
];

const documents = [
  { title: "Move-in checklist", href: "/downloads/tenant-checklist" },
  { title: "Tenant code of conduct", href: "/downloads/tenant-code-of-conduct" },
  { title: "Property rules", href: "/downloads/property-rules" },
  { title: "Lease renewal guide", href: "/downloads/lease-renewal-guide" },
];

/* Shown on /services while OWNER_SERVICES_OPEN is false in lib/site.ts. */
export default function TenantHelp() {
  return (
    <>
      <PageBanner
        title="For tenants"
        subtitle="Help for people who already rent through Erga."
        breadcrumbs={[{ label: "For tenants" }]}
      />

      <section className="bg-white text-16">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-[clamp(28px,3.6vw,44px)] text-navy mb-8">What do you need?</h2>
          <ul className="border-t border-line">
            {needs.map((need) => (
              <li
                key={need.title}
                className="grid gap-4 border-b border-line py-7 md:grid-cols-[1fr_1.6fr_auto] md:items-center md:gap-10"
              >
                <h3 className="text-[20px] font-semibold text-navy">{need.title}</h3>
                <p className="text-navy/80 leading-relaxed">{need.body}</p>
                <Button href={need.href} variant="primary">
                  {need.cta}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream border-t border-line text-16">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-[clamp(28px,3.6vw,44px)] text-navy mb-6">Checklists and rules</h2>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {documents.map((doc) => (
              <li key={doc.href} className="border-b border-line">
                <Link
                  href={doc.href}
                  className="flex min-h-[56px] items-center justify-between gap-4 py-3 font-semibold text-navy hover:text-gold-deep transition-colors"
                >
                  {doc.title}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
