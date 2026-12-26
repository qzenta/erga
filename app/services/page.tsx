import OwnerServices from "@/components/OwnerServices";
import TenantHelp from "@/components/TenantHelp";
import { pageMeta } from "@/lib/seo";
import { OWNER_SERVICES_OPEN } from "@/lib/site";

export const metadata = pageMeta(
  OWNER_SERVICES_OPEN
    ? {
        title: "Property Management in Gauteng | Erga Properties",
        description:
          "Rental property management in Gauteng, with a written scope, a clear fee and monthly reporting.",
        path: "/services",
        picture: "tenants",
      }
    : {
        title: "Tenant Help: Repairs, Leases and Guides | Erga",
        description:
          "Help for tenants who rent through Erga: report a repair, ask about your lease, and find checklists and rules.",
        path: "/services",
        picture: "tenants",
      },
);

export default function ServicesPage() {
  return OWNER_SERVICES_OPEN ? <OwnerServices /> : <TenantHelp />;
}
