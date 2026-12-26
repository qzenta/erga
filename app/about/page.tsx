import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import TrackedLink from "@/components/TrackedLink";
import { CALLOUT_FEE, bookHref } from "@/lib/electrical";
import { OWNER_SERVICES_OPEN, SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Erga | Electrical Services in Alberton",
  description:
    "Erga Concepts (Pty) Ltd, trading as Erga Properties, was incorporated in 2015. Electrical services for homes and businesses, based in Alberton.",
  path: "/about",
  picture: "about",
});

const promises = [
  { title: "A visit before a price", body: "The electrician sees the job first, so the quote is for your job and not a guess." },
  { title: "The price in writing", body: "You see each item and what it costs. Nothing starts until you accept." },
  { title: "One fee, told first", body: `The callout fee is ${CALLOUT_FEE}, and you pay it only if you decline the quote.` },
  { title: "Certificates from the right person", body: "We arrange the certificate. A qualified, registered person inspects, tests and issues it." },
];

const details = [
  ["Registered name", SITE.legalName],
  ["Trading as", SITE.tradingAs],
  ["Incorporated", "2015"],
  ["Based in", "Alberton, Gauteng, by appointment"],
  ["Hours", "Monday to Friday, 08:00 to 17:00"],
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Erga"
        picture="about"
        subtitle="An electrical services company in Alberton, working for homes and businesses across Gauteng."
        breadcrumbs={[{ label: "About" }]}
      />

      <section className="band run bg-white">
        <div className="wrap split items-start">
          <div className="grid content-start gap-6">
            <h2 className="display-lg run-tap">You know the price before we start</h2>
            <p className="lead">
              People worry about two things when they call an electrician: what
              it will cost, and whether the work is safe. We answer the first in
              writing before anything starts, and the second with testing.
            </p>
            {!OWNER_SERVICES_OPEN && (
              <p className="max-w-[56ch] text-soft">
                Some people know us because they rent through Erga. They have{" "}
                <Link href="/services" className="text-link">a page of their own</Link>.
              </p>
            )}
          </div>
          <figure>
            <div className="relative aspect-square w-full">
              <Image
                src="/images/electrical/electrician-standing.jpg"
                alt="An electrician at an open supply cabinet, with a hand on the main breaker"
                fill
                sizes="(max-width: 899px) 100vw, 44vw"
                className="object-cover object-[50%_12%]"
              />
            </div>
            <figcaption className="pt-3 text-[15px] text-soft">Working at a main supply cabinet</figcaption>
          </figure>
        </div>
      </section>

      <section className="band run bg-mist">
        <div className="wrap split">
          <h2 className="display-lg run-tap">What you can hold us to</h2>
          <ul className="border-b border-line-strong">
            {promises.map((item) => (
              <li key={item.title} className="grid gap-1.5 border-t border-line-strong py-6">
                <h3 className="text-[19px]">{item.title}</h3>
                <p className="text-soft">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band run bg-white">
        <div className="wrap split">
          <h2 className="display-lg run-tap">Company details</h2>
          <dl className="border-b border-line-strong">
            {details.map(([term, detail]) => (
              <div key={term} className="grid gap-1 border-t border-line-strong py-5 sm:grid-cols-[200px_1fr] sm:gap-5">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-soft">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band bg-navy text-white">
        <div className="wrap grid justify-items-start gap-7">
          <h2 className="display-lg">Tell us about the job</h2>
          <TrackedLink href={bookHref()} event="click_book" location="about_final_cta" className="btn btn-gold">
            Book a callout
          </TrackedLink>
        </div>
      </section>
    </>
  );
}
