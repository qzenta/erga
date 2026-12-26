import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import QuestionList from "@/components/QuestionList";
import TrackedLink from "@/components/TrackedLink";
import { CALLOUT_FEE, SERVICES, bookHref } from "@/lib/electrical";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Electrician Alberton | CoC and Electrical Services Gauteng | Erga",
  },
  description:
    "Electrician in Alberton, serving Gauteng. On-site inspection, clear quotes, Certificates of Compliance (CoC) and emergency callouts. Book online in minutes.",
  alternates: { canonical: "/electrical" },
};

const photos = [
  { src: "/images/electrical/electrician-seated.jpg", alt: "An electrician joining cables beside an open cabinet", caption: "Joining supply cables", position: "50% 38%" },
  { src: "/images/electrical/panel-closeup.jpg", alt: "Open distribution board with red, white, blue and yellow supply cables", caption: "Inside a distribution board", position: "50% 22%" },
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
    q: "Which areas do you cover?",
    a: "We are based in Alberton and work across Gauteng. Give your suburb when you book, and we tell you if it is too far.",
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
          <h2 className="display-lg run-tap">From our own jobs</h2>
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

      <section id="callout-faq" className="band run bg-white">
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
