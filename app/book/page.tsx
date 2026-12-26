import { Suspense } from "react";
import BookingForm, { BookingFormWaiting } from "@/components/BookingForm";
import PageBanner from "@/components/PageBanner";
import { CALLOUT_FEE } from "@/lib/electrical";
import { SITE, mailLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book an Electrician in Alberton | Erga",
  description:
    "Book an Erga electrician in Alberton or elsewhere in Gauteng. Four short steps, and a reply within one business day.",
  path: "/book",
  picture: "book",
});

export default function BookPage() {
  return (
    <>
      <PageBanner title="Book a callout" picture="book" low breadcrumbs={[{ label: "Book" }]} />
      <section className="band !pt-12 bg-white">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <div className="min-h-[600px] lg:min-h-[640px]">
            <Suspense fallback={<BookingFormWaiting />}>
              <BookingForm />
            </Suspense>
            <noscript>
              <p className="lead">
                This form needs JavaScript. Email {SITE.email} with your name,
                phone number, suburb and what is wrong.
              </p>
            </noscript>
          </div>
          <aside className="grid content-start gap-8 text-soft lg:border-l lg:border-line-strong lg:pl-10">
            <div>
              <h2 className="mb-2 !font-sans text-[18px] !tracking-normal text-navy">What it costs</h2>
              <p>
                Nothing now. After the visit you get a price in writing. The{" "}
                {CALLOUT_FEE} callout fee applies only if you decline it.
              </p>
            </div>
            <div>
              <h2 className="mb-2 !font-sans text-[18px] !tracking-normal text-navy">Rather write to us?</h2>
              <p>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-link">
                  WhatsApp us
                </a>{" "}
                or email{" "}
                <a href={mailLink} className="text-link">{SITE.email}</a>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
