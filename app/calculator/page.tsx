import CalculatorHub from "@/components/CalculatorHub";
import PageBanner from "@/components/PageBanner";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Bond, Affordability and Transfer Cost Calculators | Erga",
  description:
    "Work out a bond repayment, what you can afford, rental yield and transfer costs in South Africa. Rates and fees checked in December 2026.",
  path: "/calculator",
  picture: "calculator",
});

export default function CalculatorPage() {
  return (
    <>
      <PageBanner
        title="Property calculators"
        picture="calculator"
        subtitle="Four sums to do before you buy, sell or let."
        breadcrumbs={[{ label: "Resources", href: "/resources" }, { label: "Calculators" }]}
      />
      <CalculatorHub />
    </>
  );
}
