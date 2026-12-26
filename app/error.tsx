"use client";

import PageBanner from "@/components/PageBanner";
import { mailLink, SITE } from "@/lib/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <PageBanner
      title="Something went wrong"
      picture="error"
      subtitle={
        <>
          Try again. If it keeps happening, email{" "}
          <a href={mailLink} className="underline underline-offset-4">{SITE.email}</a>.
        </>
      }
      fill
    >
      <button type="button" onClick={reset} className="btn btn-gold">
        Try again
      </button>
    </PageBanner>
  );
}
