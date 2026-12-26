import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import PrintButton from "@/components/PrintButton";
import Logo from "@/components/Logo";
import { bannerFor } from "@/lib/banners";
import { GUIDES, guideBySlug } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return { title: "Guide not found" };
  return pageMeta({
    title: `${guide.title} | Erga`,
    description: `${guide.subtitle}. ${guide.summary} Read it online or print it.`,
    path: `/downloads/${slug}`,
    picture: bannerFor(slug),
  });
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

/* On screen the banner carries the title. On paper the menu, banner and footer
   are left out, and the small header below takes their place. */
export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  return (
    <>
      <div className="print:hidden">
        <PageBanner
          title={guide.title}
          picture={bannerFor(guide.slug)}
          subtitle={`${guide.subtitle}.`}
          breadcrumbs={[{ label: "Resources", href: "/resources" }, { label: guide.title }]}
        >
          <PrintButton />
        </PageBanner>
      </div>

      <article className="band bg-white print:!p-0">
        <div className="wrap print:!p-0">
          <div className="max-w-[820px] print:max-w-none">
            <div className="mb-8 hidden border-b-2 border-gold pb-5 print:block">
              <Logo className="h-11 w-auto" />
              <p className="display-md mt-3">{guide.title}</p>
              <p className="mt-1">{guide.subtitle}</p>
            </div>

            <p className="lead">{guide.intro}</p>

            {guide.sections.map((section) => (
              <section key={section.heading} className="mt-14 print:mt-8">
                <h2 className="display-md break-after-avoid border-b border-line-strong pb-4">{section.heading}</h2>
                <ul className="mt-6 grid gap-4">
                  {section.items.map((item) => {
                    const { label, detail } = typeof item === "string" ? { label: item, detail: undefined } : item;
                    return (
                      <li key={label} className="flex break-inside-avoid gap-4">
                        <span
                          aria-hidden="true"
                          className={
                            guide.checklist
                              ? "mt-1 h-[18px] w-[18px] shrink-0 border-[1.5px] border-navy"
                              : "mt-[11px] h-0.5 w-3.5 shrink-0 bg-gold-light"
                          }
                        />
                        <span>
                          <span className={detail ? "font-semibold" : ""}>{label}</span>
                          {detail && <span className="block text-soft">{detail}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}

            {guide.footer && <p className="mt-14 border-t border-line-strong pt-6 print:mt-8">{guide.footer}</p>}

            {guide.sign?.map((who) => (
              <div key={who} className="mt-14 hidden break-inside-avoid grid-cols-[2fr_1fr] gap-10 print:grid">
                <p className="border-t border-navy pt-2">{who}: name and signature</p>
                <p className="border-t border-navy pt-2">Date</p>
              </div>
            ))}

            <p className="mt-10 text-[15px] text-soft">
              For information only, and not legal advice. {SITE.legalName}, trading as {SITE.tradingAs}, {SITE.email}.
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
