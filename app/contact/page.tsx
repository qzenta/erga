import { Suspense } from "react";
import ContactForm, { ContactFormWaiting } from "@/components/ContactForm";
import PageBanner from "@/components/PageBanner";
import TrackedLink from "@/components/TrackedLink";
import { bookHref } from "@/lib/electrical";
import { SITE, mailLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Erga | Electrician in Alberton",
  description:
    "Reach Erga in Alberton by WhatsApp, email or this form. For electrical work, and for people who rent through Erga. We reply within one business day.",
  path: "/contact",
  picture: "contact",
});

const aside = "mb-2 !font-sans text-[18px] !tracking-normal text-navy";

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact us"
        picture="contact"
        subtitle="By WhatsApp, by email or with the form below. We reply within one business day."
        breadcrumbs={[{ label: "Contact" }]}
      >
        <TrackedLink href={whatsappLink("Hi Erga. ")} event="click_whatsapp" location="contact_hero" className="btn btn-gold">
          WhatsApp us
        </TrackedLink>
        <TrackedLink href={bookHref()} event="click_book" location="contact_hero" className="btn btn-line">
          Book an electrician
        </TrackedLink>
      </PageBanner>

      <section className="band bg-white">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <div className="lg:min-h-[900px]">
            <Suspense fallback={<ContactFormWaiting />}>
              <ContactForm />
            </Suspense>
            <noscript>
              <p className="lead">This form needs JavaScript. Email {SITE.email} instead.</p>
            </noscript>
          </div>
          <aside className="grid content-start gap-8 text-soft lg:border-l lg:border-line-strong lg:pl-10">
            <div>
              <h2 className={aside}>Email</h2>
              <TrackedLink href={mailLink} event="click_email" location="contact" className="text-link">
                {SITE.email}
              </TrackedLink>
            </div>
            <div>
              <h2 className={aside}>Hours</h2>
              <p>Monday to Friday, 08:00 to 17:00</p>
            </div>
            <div>
              <h2 className={aside}>Where we are</h2>
              <address className="not-italic">Alberton, Gauteng, by appointment</address>
            </div>
            <div>
              <h2 className={aside}>Company</h2>
              <p>{SITE.legalName}, trading as {SITE.tradingAs}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
