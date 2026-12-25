import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RouteBoard from "@/components/RouteBoard";
import TrackedLink from "@/components/TrackedLink";
import { OWNER_SERVICES_OPEN, SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Electrician Alberton | Erga Electrical Services Gauteng",
  },
  description:
    "Electrician in Alberton, serving Gauteng. On-site inspection and a clear quote before any work starts. Book a callout online in minutes.",
};

/* ─── Copy ─────────────────────────────────────────────────────────────── */

const certificateSteps = [
  { title: "Inspect", body: "The installation is inspected and tested." },
  { title: "Quote", body: "Anything unsafe is listed with a price. No repair starts until you accept." },
  { title: "Certify", body: "Once it passes, a registered person signs and issues your certificate." },
];

const services = [
  { title: "Fault finding and repairs", body: "Tripping breakers, dead sockets and flickering lights, traced to the cause.", href: "/electrical#booking" },
  { title: "Compliance certificates", body: "For property sales, transfers and insurance. We arrange it from inspection to certificate.", href: "#certificates" },
  { title: "Distribution boards", body: "New boards, and upgrades of overloaded ones.", href: "/electrical#services" },
  { title: "Rewiring", body: "Older homes and business premises, in full or in part.", href: "/electrical#services" },
  { title: "Lights, plugs and switches", body: "New points, fittings, dimmers and ceiling fans.", href: "/electrical#services" },
  { title: "Geysers and stoves", body: "Electrical connections for large appliances.", href: "/electrical#services" },
  { title: "Surge protection", body: "Protection at the board for what is plugged in.", href: "/electrical#services" },
];

const steps = [
  { title: "Book", body: "Tell us what is wrong and when suits you. We reply within one business day." },
  { title: "Look", body: "The electrician visits and inspects the job." },
  { title: "Quote", body: "You get an itemised price before any work starts." },
  { title: "Decide", body: "Accept, and there is no separate callout fee. Decline, and you pay R450 for the visit." },
];

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="font-medium text-gold-light">Alberton and across Gauteng</p>
          <h1 className="display-xl">Electrical work, quoted before it starts</h1>
          <p className="lead text-mist-on-navy">
            Faults, compliance certificates, rewiring and new installations for
            homes and businesses. You see the price in writing first, and
            nothing begins until you say yes.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <TrackedLink href="/electrical#booking" event="click_book" location="home_hero" className="btn btn-gold">
              Book a callout
            </TrackedLink>
            <TrackedLink href={whatsappLink()} event="click_whatsapp" location="home_hero" className="btn btn-line">
              WhatsApp us
            </TrackedLink>
          </div>
          <p className="max-w-[52ch] border-t border-white/20 pt-5 text-mist-on-navy">
            <strong className="font-semibold text-white">The callout fee is R450.</strong>{" "}
            You pay it only if you turn the quote down.
          </p>
        </div>
        <div className="home-hero-photo">
          <Image
            src="/images/electrical/electrician-ladder.jpg"
            alt="Amos, Erga's electrician, connecting cables in a distribution board"
            fill
            priority
            sizes="(max-width: 899px) 100vw, 44vw"
            className="object-cover object-[60%_24%]"
          />
        </div>
      </section>

      <RouteBoard />

      <section id="certificates" className="band run bg-white">
        <div className="wrap split">
          <div className="grid justify-items-start gap-6">
            <h2 className="display-lg run-tap">Selling? Start with the certificate</h2>
            <p className="lead">
              When a property changes owners, its electrical Certificate of
              Compliance may not be older than two years. Leave it late and it
              can hold up the sale.
            </p>
            <TrackedLink href="/electrical#booking" event="click_book" location="home_certificate" className="btn btn-navy">
              Request a certificate
            </TrackedLink>
          </div>
          <StepList items={certificateSteps} />
        </div>
      </section>

      <section id="emergency" className="bg-gold-light text-navy-deep">
        <div className="wrap grid items-center gap-6 py-10 lg:grid-cols-[1.1fr_1.3fr_auto] lg:gap-14">
          <h2 className="display-md">Burning smell, sparks or shocks?</h2>
          <p>
            Switch off at the main board if you can reach it safely, and keep
            everyone away. For a fire or an injury, call 112 from a cellphone
            first.
          </p>
          <TrackedLink href="/electrical#booking" event="click_book" location="home_emergency" className="btn btn-navy justify-self-start">
            Report an emergency
          </TrackedLink>
        </div>
      </section>

      <section id="services" className="band run bg-white">
        <div className="wrap">
          <h2 className="display-lg run-tap">What we do</h2>
          <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
            <ul className="order-2 lg:order-1">
              {services.map((service) => (
                <li key={service.title} className="border-t border-line-strong last:border-b">
                  <Link href={service.href} className="index-row">
                    <span className="display-sm">{service.title}</span>
                    <span className="text-soft">{service.body}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <figure className="order-1 flex flex-col lg:order-2">
              <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[480px] lg:flex-1">
                <Image
                  src="/images/electrical/electrician-seated.jpg"
                  alt="Erga's electrician beside an open cable cabinet, joining cables"
                  fill
                  sizes="(max-width: 1023px) 100vw, 36vw"
                  className="object-cover object-[50%_38%]"
                />
              </div>
              <figcaption className="pt-3 text-[15px] text-soft">Joining supply cables in a main cabinet</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="band run bg-navy text-white">
        <div className="wrap split">
          <div className="grid content-start gap-6">
            <h2 className="display-lg run-tap">Four steps, one price</h2>
            <p className="lead text-mist-on-navy">
              The electrician looks at the job before anyone talks money, so
              the quote is for your job and not a guess.
            </p>
          </div>
          <StepList items={steps} onNavy />
        </div>
      </section>

      <section className="band run bg-white">
        <div className="wrap grid items-end gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-8">
          <div>
            <h2 className="display-lg run-tap mb-6">Photographed on our own jobs</h2>
            <p className="lead mb-10 lg:mb-14">No stock pictures. These are Erga&apos;s own.</p>
            <figure>
              <div className="relative aspect-[2/1] w-full">
                <Image
                  src="/images/electrical/ceiling-lighting.jpg"
                  alt="Ceiling with recessed blue light strips and a round central fitting"
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="pt-3 text-[15px] text-soft">Recessed ceiling lighting</figcaption>
            </figure>
          </div>
          <figure>
            <div className="relative aspect-[5/4] w-full">
              <Image
                src="/images/electrical/panel-closeup.jpg"
                alt="Open distribution board with red, white, blue and yellow supply cables"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-[50%_22%]"
              />
            </div>
            <figcaption className="pt-3 text-[15px] text-soft">Supply cables in a distribution board</figcaption>
          </figure>
        </div>
      </section>

      <section className="band run bg-mist">
        <div className="wrap split items-end">
          {OWNER_SERVICES_OPEN ? (
            <>
              <div className="grid gap-6">
                <h2 className="display-lg run-tap">We also look after rental property</h2>
                <p className="lead">For owners and tenants, on pages of their own.</p>
              </div>
              <Link href="/services" className="btn btn-navy justify-self-start lg:justify-self-end">
                View property management
              </Link>
            </>
          ) : (
            <>
              <div className="grid gap-6">
                <h2 className="display-lg run-tap">Renting through Erga?</h2>
                <p className="lead">
                  Report a repair, ask about your lease, or find the tenant
                  checklists and rules.
                </p>
              </div>
              <Link href="/services" className="btn btn-navy justify-self-start lg:justify-self-end">
                Go to tenant help
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="band bg-navy-deep text-white">
        <div className="wrap">
          <h2 className="display-lg">Know who you are dealing with</h2>
          <dl className="mt-11 grid gap-8 md:grid-cols-3">
            {[
              ["The company", `${SITE.legalName}, incorporated in 2015 and based in Alberton.`],
              ["Your electrician", "Amos. He looks at the job himself before you get a price."],
              ["Your certificate", "Signed and issued by a registered person, after inspection and testing."],
            ].map(([term, detail]) => (
              <div key={term} className="border-t border-white/25 pt-5">
                <dt className="font-semibold">{term}</dt>
                <dd className="mt-2 text-mist-on-navy">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

function StepList({
  items,
  onNavy = false,
}: {
  items: { title: string; body: string }[];
  onNavy?: boolean;
}) {
  return (
    <ol className={onNavy ? "border-b border-white/25" : "border-b border-line-strong"}>
      {items.map((item) => (
        <li
          key={item.title}
          className={`grid gap-1.5 border-t py-6 sm:grid-cols-[150px_1fr] sm:gap-5 ${onNavy ? "border-white/25" : "border-line-strong"}`}
        >
          <strong className="display-sm">{item.title}</strong>
          <p className={onNavy ? "text-mist-on-navy" : "text-soft"}>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
