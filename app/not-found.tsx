import type { Metadata } from "next";
import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="band !pt-[136px] flex flex-1 items-center bg-navy text-white">
      <div className="wrap grid gap-7">
        <h1 className="display-xl">This page is not here</h1>
        <p className="lead text-mist-on-navy">
          It may have moved. These will get you where you need to be.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/electrical#booking" className="btn btn-gold">Book a callout</Link>
          <Link href="/" className="btn btn-line">Go to the home page</Link>
          <TrackedLink href={whatsappLink()} event="click_whatsapp" location="not_found" className="btn btn-line">
            WhatsApp us
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
