import type { Metadata } from "next";
import OwnerServices from "@/components/OwnerServices";
import TenantHelp from "@/components/TenantHelp";
import { OWNER_SERVICES_OPEN } from "@/lib/site";

export const metadata: Metadata = {
  ...(OWNER_SERVICES_OPEN
    ? {
        title: { absolute: "Property Management | Erga Properties" },
        description:
          "Rental property management in Gauteng, with a written scope, a clear fee and monthly reporting.",
      }
    : {
        title: { absolute: "Tenant Help | Erga Properties" },
        description:
          "Help for tenants who rent through Erga: report a repair, ask about your lease, and find checklists and rules.",
      }),
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return OWNER_SERVICES_OPEN ? <OwnerServices /> : <TenantHelp />;
}
