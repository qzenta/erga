import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import FAQAccordion from "@/components/FAQAccordion";
import { faqs } from "@/lib/faqs";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Questions and Answers | Erga" },
  description:
    "Answers about booking an electrician, callout fees, compliance certificates and help for tenants.",
};

export default function FAQsPage() {
  return (
    <>
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Booking, callout fees, certificates and help for tenants."
        breadcrumbs={[{ label: "FAQs" }]}
      />
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <FAQAccordion faqs={faqs} />

          <div className="mt-14 text-center">
            <p className="text-navy/70 mb-4">
              Can&apos;t find what you&apos;re looking for?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-navy text-white px-8 py-3 text-sm tracking-widest uppercase hover:bg-gold transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
