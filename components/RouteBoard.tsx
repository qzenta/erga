import Link from "next/link";
import { bookHref } from "@/lib/electrical";
import { OWNER_SERVICES_OPEN } from "@/lib/site";

const routes = [
  { title: "Something is wrong", body: "Tripping, dead plugs, flickering lights", cta: "Book a visit", href: bookHref("fault") },
  { title: "I need a certificate", body: "For a sale, a transfer or insurance", cta: "See how it works", href: "/electrical/coc" },
  { title: "I am planning work", body: "Rewiring, a new board, lights or plugs", cta: "See what we do", href: "/electrical" },
  OWNER_SERVICES_OPEN
    ? { title: "It is about property", body: "For owners and tenants", cta: "Get to the right place", href: "/services" }
    : { title: "I rent through Erga", body: "Repairs, leases and tenant documents", cta: "Go to tenant help", href: "/services" },
];

/* Four routes by need, drawn like breakers on a board: the lever lifts when a
   route is pointed at or focused. The lever is decoration only. */
export default function RouteBoard() {
  return (
    <nav aria-label="What do you need?" className="bg-navy-deep text-white">
      <ul className="wrap board">
        {routes.map((route) => (
          <li key={route.title}>
            <Link href={route.href} className="breaker">
              <span className="lever" aria-hidden="true" />
              <span className="grid content-start gap-2">
                <span className="display-sm">{route.title}</span>
                <span className="text-mist-on-navy">{route.body}</span>
              </span>
              <span className="breaker-cta">{route.cta}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
