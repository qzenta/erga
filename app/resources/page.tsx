import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: { absolute: "Resources & Insights | Erga Properties" },
  description:
    "Property calculators, checklists and printable guides for owners and tenants in South Africa.",
};

type Article = {
  category: string;
  title: string;
  excerpt: string;
  href: string;
  buttonLabel: string;
};

const articles: Article[] = [
  {
    category: "Tools",
    title: "Property Calculators",
    excerpt:
      "Estimate bond repayments, affordability, rental yield and transfer costs for a property in South Africa.",
    href: "/calculator",
    buttonLabel: "Open Calculators",
  },
  {
    category: "Tenant Guide",
    title: "Moving In Checklist for New Tenants",
    excerpt:
      "What to do before moving day, on the day itself and in the first week after you get the keys.",
    href: "/downloads/tenant-checklist",
    buttonLabel: "Read Checklist",
  },
  {
    category: "Downloads",
    title: "Guides & Templates",
    excerpt:
      "Printable checklists and guides for tenants and property owners.",
    href: "/tools#downloads",
    buttonLabel: "View Downloads",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageBanner
        title="Resources & Insights"
        subtitle="Calculators, checklists and guides for property owners and tenants in South Africa."
        image="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1600&q=80&auto=format&fit=crop"
        imageAlt="Professional working at desk with documents"
        breadcrumbs={[{ label: "Resources" }]}
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-navy/75 max-w-2xl mx-auto text-lg text-center mb-14">
            Calculators, checklists and guides you can use today.
          </p>

          <div className="grid gap-8 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.title} {...article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ArticleCard({
  category,
  title,
  excerpt,
  href,
  buttonLabel,
}: Article) {
  return (
    <div className="relative border border-gold/30 bg-white flex flex-col overflow-hidden hover:border-gold transition-colors">
      <div className="p-8 flex flex-col flex-1">
        <span className="inline-block text-xs tracking-widest uppercase text-gold border border-gold/40 px-3 py-1 mb-5 self-start">
          {category}
        </span>
        <h2 className="text-xl text-navy mb-4 leading-snug">{title}</h2>
        <p className="text-navy/75 leading-relaxed flex-1">{excerpt}</p>
        <div className="mt-6">
          <Link
            href={href}
            className="inline-flex items-center text-sm tracking-widest uppercase text-navy border-b border-gold pb-1 hover:text-gold transition-colors"
          >
            {buttonLabel} &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
