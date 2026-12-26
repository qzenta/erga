import type { ReactNode } from "react";
import PageBanner from "@/components/PageBanner";
import type { BannerKey } from "@/lib/banners";

/* The layout of the privacy, terms and cookie pages. */
export function LegalPage({
  title,
  picture,
  updated,
  children,
}: {
  title: string;
  picture: BannerKey;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageBanner title={title} picture={picture} low subtitle={`Last updated: ${updated}`} breadcrumbs={[{ label: title }]} />
      <section className="band bg-white">
        <div className="wrap">
          <div className="grid max-w-[760px] gap-12">{children}</div>
        </div>
      </section>
    </>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="display-sm mb-3">{title}</h2>
      <div className="text-soft">{children}</div>
    </div>
  );
}
