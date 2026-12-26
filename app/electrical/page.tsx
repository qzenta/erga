import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import QuestionList from "@/components/QuestionList";
import TrackedLink from "@/components/TrackedLink";
import { AREAS, CALLOUT_FEE, SERVICES, bookHref } from "@/lib/electrical";
import { whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Electrical Services in Alberton and Gauteng | Erga",
  description:
    "Fault finding, compliance certificates, rewiring, installations and emergencies in Alberton and across Gauteng. A written price before any work starts.",
  path: "/electrical",
  picture: "electrical",
});

const photos = [
  { src: "/images/electrical/electrician-seated.jpg", alt: "An electrician joining cables beside an open cabinet", caption: "Joining supply cables", position: "50% 38%" },
  { src: "/images/electrical/electrician-ladder.jpg", alt: "An electrician connecting cables in an open distribution board", caption: "Connecting a distribution board", position: "50% 12%" },
  { src: "/images/electrical/ceiling-lighting.jpg", alt: "Ceiling with recessed blue light strips and a round central fitting", caption: "Recessed ceiling lighting", position: "50% 50%" },
];

const questions = [
  {
    q: "What happens if I decline the quote?",
    a: `You pay the ${CALLOUT_FEE} callout fee, which covers the visit and the inspection. You agree to this when you book.`,
  },
  {
    q: "And if I go ahead?",
    a: "There is no separate callout fee. You pay the price on the quote you accepted.",
  },
  {
    q: "When will I hear from you?",
    a: "Within one business day. Emergencies are handled first.",
  },
];

export default function ElectricalPage() {
  return (
    <>
      <PageBanner
        title="Electrical services"
        picture="electrical"
        subtitle="For homes and businesses in Alberton and across Gauteng. Inspected on site, and priced in writing before any work starts."
        breadcrumbs={[{ label: "Electrical" }]}
      >
        <TrackedLink href={bookHref()} event="click_book" location="electrical_hero" className="btn btn-gold">
          Book a callout
        </TrackedLink>
        <TrackedLink href={whatsappLink()} event="click_whatsapp" location="electrical_hero" className="btn btn-line">
          WhatsApp us
        </TrackedLink>
      </PageBanner>

      <section id="services" className="band run bg-white">
        <div className="wrap">
          <h2 className="display-lg run-tap">Choose what you need</h2>
          <ul className="mt-10 lg:mt-14">
            {SERVICES.map((service) => (
              <li key={service.slug} className="border-t border-line-strong last:border-b">
                <Link href={`/electrical/${service.slug}`} className="index-row">
                  <span className="display-sm">{service.name}</span>
                  <span className="text-soft">{service.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-soft">
            Not on the list?{" "}
            <Link href={bookHref("work")} className="font-semibold text-gold-deep underline underline-offset-4">
              Describe the job
            </Link>{" "}
            and we tell you if we can do it.
          </p>
        </div>
      </section>

      <section className="band run bg-mist">
        <div className="wrap">
          <h2 className="display-lg run-tap">Real work, no stock pictures</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14">
            {photos.map((photo) => (
              <figure key={photo.src}>
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 30vw"
                    className="object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                </div>
                <figcaption className="pt-3 text-[15px] text-soft">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="areas" className="band run bg-white">
        <div className="wrap split">
          <div className="grid content-start gap-6">
            <h2 className="display-lg run-tap">Where we work</h2>
            <p className="lead">
              We are based in Alberton and work across Gauteng. Not on the
              list? Give your suburb when you book, and we tell you if it is
              too far.
            </p>
          </div>
          <dl className="border-b border-line-strong">
            {[
              ["In Alberton", AREAS.near],
              ["Close by", AREAS.further],
            ].map(([term, names]) => (
              <div key={String(term)} className="border-t border-line-strong py-6">
                <dt className="display-sm">{term}</dt>
                <dd className="mt-2 max-w-[60ch] text-soft">{(names as string[]).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="callout-faq" className="band run bg-mist">
        <div className="wrap split">
          <h2 className="display-lg run-tap">The callout fee, in plain words</h2>
          <QuestionList items={questions} />
        </div>
      </section>

      {/* Older links point at #booking */}
      <section id="booking" className="band bg-navy text-white">
        <div className="wrap grid justify-items-start gap-7">
          <h2 className="display-lg">Ready when you are</h2>
          <p className="lead text-mist-on-navy">
            Four short steps. We reply within one business day.
          </p>
          <TrackedLink href={bookHref()} event="click_book" location="electrical_final_cta" className="btn btn-gold">
            Book a callout
          </TrackedLink>
        </div>
      </section>
    </>
  );
}
