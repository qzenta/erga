import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import CalculatorHub from "@/components/CalculatorHub";

export const metadata: Metadata = {
  title: { absolute: "Property Calculators | Erga Properties" },
  description:
    "Free South African property calculators — bond repayments, affordability, rental yield estimator, and transfer cost calculator. Prime rate of 10.75% checked in December 2026.",
};

export default function CalculatorPage() {
  return (
    <>
      <PageBanner
        title="Property Calculators"
        subtitle="Bond repayments, affordability, rental yield, and transfer costs — all in one place."
        breadcrumbs={[{ label: "Tools", href: "/tools" }, { label: "Calculators" }]}
      />
      <CalculatorHub />
    </>
  );
}
