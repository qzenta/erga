"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import TrackedLink from "@/components/TrackedLink";
import { OWNER_SERVICES_OPEN, SITE, mailLink } from "@/lib/site";

/* Electrical first. The second item reads "For Tenants" while owner services
   are switched off in lib/site.ts. */
const NAV = [
  { label: "Electrical", href: "/electrical" },
  { label: OWNER_SERVICES_OPEN ? "Property" : "For Tenants", href: "/services" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isRouteActive(pathname: string, href: string): boolean {
  return pathname.startsWith(href);
}

/* "page" for the page itself, "true" for a page inside that part of the site */
const currentMark = (pathname: string, href: string) =>
  pathname === href ? "page" : isRouteActive(pathname, href) ? "true" : undefined;

/* ─── Component ───────────────────────────────────────────────────────── */
export default function Navbar() {
  /* Store the pathname at which the menu was opened; the drawer renders only
     while the pathname still matches, so navigation closes it without an effect. */
  const [openAt, setOpenAt] = useState<string | null>(null);
  const pathname = usePathname();
  const mobileOpen = openAt === pathname;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-line"
      style={{ height: 72 }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpenAt(null);
      }}
    >
      <nav className="relative wrap h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" aria-label="Erga home" className="shrink-0">
          <Logo className="h-11 w-auto" />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden lg:flex items-center gap-2">
          {NAV.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={currentMark(pathname, item.href)}
                  className={[
                    "block px-3 py-2.5 text-[16px] font-medium transition-colors",
                    active ? "text-gold-deep" : "text-navy hover:text-gold-deep",
                  ].join(" ")}
                >
                  {item.label}
                  <span
                    className={[
                      "block h-[2px] bg-gold transition-all duration-200 mt-0.5",
                      active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0",
                    ].join(" ")}
                    style={{ transformOrigin: "left" }}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right group — email + CTA */}
        <div className="hidden lg:flex items-center gap-5 shrink-0">
          <TrackedLink
            href={mailLink}
            event="click_email"
            location="navbar"
            className="hidden xl:flex items-center gap-1.5 text-[15px] font-semibold text-navy hover:text-gold-deep transition-colors"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m2 7 10 6 10-6" />
            </svg>
            {SITE.email}
          </TrackedLink>
          <Link
            href="/book"
            className="btn btn-navy !min-h-[46px] !px-5 !text-[16px]"
          >
            Book a callout
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="lg:hidden flex items-center justify-center min-h-[44px] min-w-[44px] p-2 text-navy"
          onClick={() => setOpenAt(mobileOpen ? null : pathname)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
                <line x1="4" y1="17" x2="20" y2="17" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white pb-20 shadow-xl md:pb-0 lg:hidden"
        >
          <ul className="divide-y divide-line">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={currentMark(pathname, item.href)}
                  className="display-sm block px-[var(--gutter)] py-4 text-navy"
                  onClick={() => setOpenAt(null)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="px-[var(--gutter)] py-5">
              <Link
                href="/book"
                className="btn btn-navy w-full"
                onClick={() => setOpenAt(null)}
              >
                Book a callout
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
