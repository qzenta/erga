"use client";

import { mailLink, SITE } from "@/lib/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="band !pt-[136px] flex flex-1 items-center bg-navy text-white">
      <div className="wrap grid gap-7">
        <h1 className="display-xl">Something went wrong</h1>
        <p className="lead text-mist-on-navy">
          Try again. If it keeps happening, email{" "}
          <a href={mailLink} className="underline underline-offset-4">{SITE.email}</a>.
        </p>
        <button type="button" onClick={reset} className="btn btn-gold justify-self-start">
          Try again
        </button>
      </div>
    </section>
  );
}
