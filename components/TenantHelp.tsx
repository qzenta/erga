import Link from "next/link";
import LinkRows from "@/components/LinkRows";
import PageBanner from "@/components/PageBanner";
import QuestionList from "@/components/QuestionList";
import { contactHref } from "@/lib/contact";
import { TENANT_FAQS } from "@/lib/faqs";
import { GUIDES } from "@/lib/guides";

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

const documents = GUIDES.filter((guide) => guide.group === "tenant").map((guide) => ({
  title: guide.title,
  body: guide.summary,
  href: `/downloads/${guide.slug}`,
}));

/* Shown on /services while OWNER_SERVICES_OPEN is false in lib/site.ts. */
export default function TenantHelp() {
  return (
    <>
      <PageBanner
        title="Tenant help"
        picture="tenants"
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
          <LinkRows items={needs} />
        </div>
      </section>

      <section id="documents" className="band run bg-mist">
        <div className="wrap">
          <h2 className="display-lg run-tap">Checklists and rules</h2>
          <LinkRows items={documents} />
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
