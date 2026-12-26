import type { ReactNode } from "react";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import { breadcrumbData } from "@/lib/seo";

type Crumb = { label: string; href?: string };

type Props = {
  title: string;
  subtitle?: string;
  breadcrumbs?: Crumb[];
  /** Buttons under the subtitle */
  children?: ReactNode;
};

/* One heading for every inner page: flat navy, serif title, no stock photo. */
export default function PageBanner({ title, subtitle, breadcrumbs, children }: Props) {
  return (
    <div className="bg-navy pt-[72px] text-white">
      <div className="wrap pb-14 pt-10 md:pb-20 md:pt-16">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-7">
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
        <h1 className="display-xl max-w-[16ch]">{title}</h1>
        {subtitle && <p className="lead mt-5 text-mist-on-navy">{subtitle}</p>}
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </div>
    </div>
  );
}
