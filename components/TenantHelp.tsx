import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import QuestionList from "@/components/QuestionList";
import { contactHref } from "@/lib/contact";
import { TENANT_FAQS } from "@/lib/faqs";

const needs = [
  {
    title: "Report a repair",
    body: "Give the address, what is wrong and since when.",
    href: contactHref("repair"),
  },
  {
    title: "Ask about your lease or a payment",
    body: "Ask in writing, so that you have a record.",
    href: contactHref("lease"),
  },
  {
    title: "Something electrical is unsafe",
    body: "Burning smell, sparks or shocks. What to do first, and how to reach us.",
    href: "/electrical/emergency",
  },
];

const documents = [
  { title: "Move-in checklist", body: "What to do before and on the day.", href: "/downloads/tenant-checklist" },
  { title: "Tenant code of conduct", body: "What is expected of everyone who rents.", href: "/downloads/tenant-code-of-conduct" },
  { title: "Property rules", body: "How the property and shared spaces are used.", href: "/downloads/property-rules" },
  { title: "Lease renewal guide", body: "What happens when a lease comes to its end.", href: "/downloads/lease-renewal-guide" },
];

/* Shown on /services while OWNER_SERVICES_OPEN is false in lib/site.ts. */
export default function TenantHelp() {
  return (
    <>
      <PageBanner
        title="Tenant help"
        subtitle="For people who already rent through Erga."
        breadcrumbs={[{ label: "Tenant help" }]}
      >
        <Link href={contactHref("repair")} className="btn btn-gold">
          Report a repair
        </Link>
      </PageBanner>

      <section className="band run bg-white">
        <div className="wrap">
          <h2 className="display-lg run-tap">What do you need?</h2>
          <Rows items={needs} />
        </div>
      </section>

      <section id="documents" className="band run bg-mist">
        <div className="wrap">
          <h2 className="display-lg run-tap">Checklists and rules</h2>
          <Rows items={documents} />
        </div>
      </section>

      <section className="band run bg-white">
        <div className="wrap split">
          <h2 className="display-lg run-tap">Good to know</h2>
          <QuestionList items={TENANT_FAQS} />
        </div>
      </section>
    </>
  );
}

function Rows({ items }: { items: { title: string; body: string; href: string }[] }) {
  return (
    <ul className="mt-10 lg:mt-14">
      {items.map((item) => (
        <li key={item.href} className="border-t border-line-strong last:border-b">
          <Link href={item.href} className="index-row">
            <span className="display-sm">{item.title}</span>
            <span className="text-soft">{item.body}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
