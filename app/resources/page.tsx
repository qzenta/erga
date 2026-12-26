import LinkRows from "@/components/LinkRows";
import PageBanner from "@/components/PageBanner";
import { GUIDES } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Electrical Safety, Calculators and Guides | Erga",
  description:
    "Electrical safety steps, how a compliance certificate works, property calculators, and printable guides for tenants in South Africa.",
  path: "/resources",
  picture: "resources",
});

const electrical = [
  { title: "What to do in an emergency", body: "Burning smells, sparks, shocks and water near the wiring.", href: "/electrical/emergency" },
  { title: "How a certificate works", body: "When you need one, what is inspected and what happens if it fails.", href: "/electrical/coc" },
  { title: "Common questions", body: "Booking, the callout fee, certificates and renting.", href: "/faqs" },
];

const calculators = [
  { title: "Bond repayment", body: "The monthly payment, the interest and what paying extra saves.", href: "/calculator#bond" },
  { title: "What you can afford", body: "A price to aim for, from your income and costs.", href: "/calculator#affordability" },
  { title: "Rental yield", body: "What a rental earns before and after costs.", href: "/calculator#yield" },
  { title: "Transfer costs", body: "Transfer duty, attorneys and the deeds office.", href: "/calculator#transfer" },
];

const guides = (group: "tenant" | "owner") =>
  GUIDES.filter((guide) => guide.group === group).map((guide) => ({
    title: guide.title,
    body: guide.summary,
    href: `/downloads/${guide.slug}`,
  }));

const sections = [
  { id: "electrical", title: "Electricity at home", items: electrical },
  { id: "calculators", title: "Property calculators", items: calculators },
  { id: "downloads", title: "Guides for tenants", items: guides("tenant") },
  { id: "owners", title: "Guides for owners", items: guides("owner") },
].filter((section) => section.items.length > 0);

export default function ResourcesPage() {
  return (
    <>
      <PageBanner
        title="Resources"
        picture="resources"
        subtitle="Safety steps, calculators and guides you can print."
        breadcrumbs={[{ label: "Resources" }]}
      />
      {sections.map((section, index) => (
        <section key={section.id} id={section.id} className={`band run ${index % 2 ? "bg-mist" : "bg-white"}`}>
          <div className="wrap">
            <h2 className="display-lg run-tap">{section.title}</h2>
            <LinkRows items={section.items} />
          </div>
        </section>
      ))}
    </>
  );
}
