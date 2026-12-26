import Link from "next/link";
import ErgoLogo from "@/components/ui/ErgoLogo";
import TrackedLink from "@/components/TrackedLink";
import { CookieChoicesButton } from "@/components/AnalyticsConsent";
import { OWNER_SERVICES_OPEN, SITE, mailLink, whatsappLink } from "@/lib/site";

const columns = [
  {
    title: "Electrical",
    links: [
      { href: "/book", label: "Book a callout" },
      { href: "/electrical/coc", label: "Compliance certificates" },
      { href: "/electrical/emergency", label: "Emergencies" },
      { href: "/electrical", label: "All services" },
    ],
  },
  {
    title: OWNER_SERVICES_OPEN ? "Property" : "Tenants",
    links: [
      { href: "/services", label: OWNER_SERVICES_OPEN ? "Property management" : "Tenant help" },
      { href: "/tools", label: "Checklists and rules" },
      { href: "/calculator", label: "Calculators" },
      { href: "/faqs", label: "Common questions" },
    ],
  },
  {
    title: "Erga",
    links: [
      { href: "/about", label: "About" },
      { href: "/resources", label: "Resources" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
];

const link = "inline-block py-1.5 underline-offset-4 hover:text-white hover:underline";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/15 bg-navy-deep text-mist-on-navy">
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.3fr_2.4fr] lg:gap-20 lg:py-20">
        <div className="grid content-start justify-items-start gap-5">
          <ErgoLogo className="h-12 w-auto brightness-0 invert" />
          <address className="not-italic">
            Alberton, Gauteng, by appointment
            <br />
            Monday to Friday, 08:00 to 17:00
          </address>
          <div className="grid justify-items-start">
            <TrackedLink href={mailLink} event="click_email" location="footer" className={link}>
              {SITE.email}
            </TrackedLink>
            <TrackedLink href={whatsappLink()} event="click_whatsapp" location="footer" className={link}>
              Chat on WhatsApp
            </TrackedLink>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="mb-3 font-semibold text-white">{column.title}</p>
              <ul>
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={link}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15 text-[15px]">
        <div className="wrap flex flex-col gap-3 py-6 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 {SITE.legalName}, trading as {SITE.tradingAs}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {legalLinks.map((item) => (
              <Link key={item.href} href={item.href} className={link}>{item.label}</Link>
            ))}
            <CookieChoicesButton className={`${link} text-[15px]`} />
          </nav>
          <a href="https://qzenta.com" target="_blank" rel="noopener noreferrer" className={link}>
            Powered by Qzenta
          </a>
        </div>
      </div>
    </footer>
  );
}
