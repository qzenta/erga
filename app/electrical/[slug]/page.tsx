import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import QuestionList from "@/components/QuestionList";
import StructuredData from "@/components/StructuredData";
import TrackedLink from "@/components/TrackedLink";
import { bannerFor } from "@/lib/banners";
import { SERVICES, bookHref, serviceBySlug } from "@/lib/electrical";
import { pageMeta, serviceData } from "@/lib/seo";
import { whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceBySlug((await params).slug);
  if (!service) return {};
  return pageMeta({
    title: `${service.metaTitle} | Erga`,
    description: service.metaDescription,
    path: `/electrical/${service.slug}`,
    picture: bannerFor(service.slug),
  });
}

export default async function ServicePage({ params }: Props) {
  const service = serviceBySlug((await params).slug);
  if (!service) notFound();

  const book = bookHref(service.job);
  const message = `Hi Erga, I need help with: ${service.name}. `;

  return (
    <>
      <StructuredData data={serviceData(service.name, service.metaDescription, `/electrical/${service.slug}`, bannerFor(service.slug))} />
      <PageBanner
        title={service.heading}
        picture={bannerFor(service.slug)}
        subtitle={service.intro}
        breadcrumbs={[{ label: "Electrical", href: "/electrical" }, { label: service.name }]}
      >
        <TrackedLink href={book} event="click_book" location={`service_${service.slug}`} className="btn btn-gold">
          {service.cta}
        </TrackedLink>
        <TrackedLink href={whatsappLink(message)} event="click_whatsapp" location={`service_${service.slug}`} className="btn btn-line">
          WhatsApp us
        </TrackedLink>
      </PageBanner>

      <section className="band run bg-white">
        <div className="wrap split">
          <h2 className="display-lg run-tap">{service.listTitle}</h2>
          <dl className="border-b border-line-strong">
            {service.list.map((item) => (
              <div key={item.title} className="border-t border-line-strong py-6">
                <dt className="display-sm">{item.title}</dt>
                <dd className="mt-2 max-w-[60ch] text-soft">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band run bg-mist">
        <div className="wrap split">
          <h2 className="display-lg run-tap">Good to know</h2>
          <QuestionList items={service.questions} />
        </div>
      </section>

      <section className="band bg-navy text-white">
        <div className="wrap split items-end">
          <div className="grid justify-items-start gap-7">
            <h2 className="display-lg">Tell us about it</h2>
            <p className="lead text-mist-on-navy">
              Four short steps. We reply within one business day.
            </p>
            <TrackedLink href={book} event="click_book" location={`service_${service.slug}_end`} className="btn btn-gold">
              {service.cta}
            </TrackedLink>
          </div>
          <nav aria-label="Other electrical services">
            <ul className="border-b border-white/25">
              {SERVICES.filter((other) => other.slug !== service.slug).map((other) => (
                <li key={other.slug} className="border-t border-white/25">
                  <Link href={`/electrical/${other.slug}`} className="block py-4 underline-offset-4 hover:underline">
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
