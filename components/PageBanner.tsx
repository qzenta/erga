import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import { BANNERS, type BannerKey } from "@/lib/banners";
import { breadcrumbData } from "@/lib/seo";

type Crumb = { label: string; href?: string };

type Props = {
  title: string;
  /** Which picture, from lib/banners.ts */
  picture: BannerKey;
  subtitle?: ReactNode;
  breadcrumbs?: Crumb[];
  /** Lower, for pages where the content should start soon */
  low?: boolean;
  /** Fills the space down to the footer, for pages with nothing below */
  fill?: boolean;
  /** Buttons under the subtitle */
  children?: ReactNode;
};

/* The top of every inner page: the title on navy, and a picture of its own
   above it on a phone or beside it on a wider screen. The text never lies on
   the picture, so it stays readable whatever the picture shows. */
export default function PageBanner({ title, picture, subtitle, breadcrumbs, low, fill, children }: Props) {
  const { src, alt, position } = BANNERS[picture];
  return (
    <div className={`page-banner${low ? " page-banner-low" : ""}${fill ? " flex-1" : ""}`}>
      <div className="page-banner-photo">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 899px) 100vw, 50vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <div className="wrap page-banner-text">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb">
            <StructuredData data={breadcrumbData(breadcrumbs)} />
            <ol className="flex flex-wrap items-center gap-2 text-[15px] text-mist-on-navy">
              <li>
                <Link href="/" className="underline-offset-4 hover:underline">Home</Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {crumb.href ? (
                    <Link href={crumb.href} className="underline-offset-4 hover:underline">{crumb.label}</Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="page-banner-title">{title}</h1>
        {subtitle && <p className="lead text-mist-on-navy">{subtitle}</p>}
        {children && <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
      </div>
    </div>
  );
}
