import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import TrackedLink from "@/components/TrackedLink";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageBanner
      title="This page is not here"
      picture="not-found"
      subtitle="It may have moved. These will get you where you need to be."
      fill
    >
      <Link href="/book" className="btn btn-gold">Book a callout</Link>
      <Link href="/" className="btn btn-line">Go to the home page</Link>
      <TrackedLink href={whatsappLink()} event="click_whatsapp" location="not_found" className="btn btn-line">
        WhatsApp us
      </TrackedLink>
    </PageBanner>
  );
}
