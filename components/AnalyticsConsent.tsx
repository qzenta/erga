"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MicrosoftClarity from "@/components/MicrosoftClarity";
import { clearChoice, getChoice, getServerChoice, saveChoice, subscribe } from "@/lib/consent";

const configured = Boolean(
  process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_CLARITY_ID,
);

/* Google Analytics and Microsoft Clarity load only after the visitor accepts.
   Declining is as easy as accepting, and the choice can be changed from the
   "Cookie choices" button in the footer. */
export default function AnalyticsConsent() {
  const choice = useSyncExternalStore(subscribe, getChoice, getServerChoice);

  if (!configured) return null;

  if (choice === "accepted") {
    return (
      <>
        <GoogleAnalytics />
        <MicrosoftClarity />
      </>
    );
  }

  if (choice !== "unset") return null;

  const button =
    "inline-flex min-h-[44px] flex-1 items-center justify-center border border-white px-5 text-[14px] font-semibold transition-colors sm:flex-none";

  return (
    <section
      aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-[calc(56px+env(safe-area-inset-bottom))] z-[60] border-t-2 border-gold-light bg-navy text-white md:bottom-0"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[68ch] text-[14px] leading-relaxed text-white/90">
          May we use Google Analytics and Microsoft Clarity to see how the site
          is used? Clarity also records page movements. Nothing is loaded
          unless you accept.{" "}
          <Link href="/cookies" className="underline underline-offset-4">
            Read the cookie policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => saveChoice("declined")}
            className={`${button} bg-navy text-white hover:bg-white hover:text-navy`}
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => saveChoice("accepted")}
            className={`${button} bg-white text-navy hover:bg-navy hover:text-white`}
          >
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}

export function CookieChoicesButton({ className = "" }: { className?: string }) {
  if (!configured) return null;
  return (
    <button type="button" onClick={clearChoice} className={className}>
      Cookie choices
    </button>
  );
}
