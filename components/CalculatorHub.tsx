"use client";

import { useSyncExternalStore } from "react";
import Calculator from "@/components/Calculator";
import type { CalculatorField } from "@/components/Calculator";
import { PRIME, affordability, bond, rentalYield, transferCosts } from "@/lib/calculators";

/* A plain space for thousands, so that the server and every browser agree */
const rand = (value: number) => {
  const digits = String(Math.abs(Math.round(value))).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
  return `${Math.round(value) < 0 ? "-" : ""}R\u00a0${digits}`;
};
const percent = (value: number) => `${value.toFixed(1)}%`;
const span = (months: number) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [years && `${years} year${years === 1 ? "" : "s"}`, rest && `${rest} month${rest === 1 ? "" : "s"}`];
  return parts.filter(Boolean).join(" ") || "0 months";
};

const rate: CalculatorField = {
  key: "rate",
  label: "Interest rate",
  hint: `Prime was ${PRIME}% in December 2026`,
  unit: "%",
  start: PRIME,
};
const years: CalculatorField = { key: "years", label: "Loan term", unit: "years", start: 20 };

const estimate = "An estimate only. Your bank or bond originator gives you the real figure.";

const CALCULATORS = [
  {
    id: "bond",
    tab: "Bond repayment",
    title: "What will the bond cost?",
    intro: "The monthly payment, the interest, and what a little extra each month saves you.",
    fields: [
      { key: "price", label: "Purchase price", unit: "R", start: 1000000 },
      { key: "deposit", label: "Deposit", unit: "R", start: 0 },
      rate,
      years,
      { key: "extra", label: "Extra each month", hint: "Leave it at 0 if you will not pay extra", unit: "R", start: 0 },
    ] as CalculatorField[],
    compute: (v: Record<string, number>) => {
      const r = bond(v.price, v.deposit, v.rate, Math.min(v.years, 40), v.extra);
      return (
        r && {
          main: { label: "Monthly payment", value: rand(r.instalment + v.extra) },
          rows: [
            ["Loan", rand(r.loan)],
            ["Interest in total", rand(r.interest)],
            ["Paid off in", span(r.months)],
            ...(r.months > 60 ? [["Still owed after 5 years", rand(r.afterFive)]] : []),
            ...(v.extra > 0
              ? [["Interest saved by paying extra", rand(r.interestSaved)], ["Time saved", span(r.monthsSaved)]]
              : []),
          ] as [string, string][],
        }
      );
    },
    empty: "Enter a price above the deposit, and a loan term.",
    note: estimate,
  },
  {
    id: "affordability",
    tab: "What you can afford",
    title: "How much could you borrow?",
    intro: "Lenders often use about 30% of income before tax as a guide. This also looks at what you have left each month, and uses the lower of the two.",
    fields: [
      { key: "gross", label: "Income before tax", hint: "Each month", unit: "R", start: 50000 },
      { key: "takeHome", label: "Take-home pay", hint: "Each month", unit: "R", start: 38000 },
      { key: "costs", label: "Debt and living costs", hint: "Each month, without your rent", unit: "R", start: 18000 },
      { key: "deposit", label: "Deposit", hint: "What you have saved for it", unit: "R", start: 100000 },
      rate,
      years,
    ] as CalculatorField[],
    compute: (v: Record<string, number>) => {
      const r = affordability(v.gross, v.takeHome, v.costs, v.deposit, v.rate, Math.min(v.years, 40));
      return (
        r && {
          main: { label: "Purchase price, about", value: rand(r.price) },
          rows: [
            ["Monthly payment", rand(r.instalment)],
            ["Loan", rand(r.loan)],
            ["Deposit", rand(v.deposit)],
          ] as [string, string][],
        }
      );
    },
    empty: "With these figures nothing is left for a bond payment.",
    note: estimate,
  },
  {
    id: "yield",
    tab: "Rental yield",
    title: "What does a rental earn?",
    intro: "Gross yield is the rent against the price. Net yield takes the running costs off first.",
    fields: [
      { key: "price", label: "Purchase price", unit: "R", start: 1200000 },
      { key: "rent", label: "Rent each month", unit: "R", start: 9500 },
      { key: "rates", label: "Rates and taxes", hint: "Each month", unit: "R", start: 1200 },
      { key: "levy", label: "Levy", hint: "Each month", unit: "R", start: 800 },
      { key: "management", label: "Managing agent", hint: "Each month, if you use one", unit: "R", start: 0 },
      { key: "vacancy", label: "Time without a tenant", hint: "One month a year is about 8%", unit: "%", start: 8 },
    ] as CalculatorField[],
    compute: (v: Record<string, number>) => {
      const r = rentalYield(v.rent, v.price, v.rates, v.levy, v.management, Math.min(v.vacancy, 100));
      return (
        r && {
          main: { label: "Net yield", value: percent(r.net) },
          rows: [
            ["Gross yield", percent(r.gross)],
            ["Left each month", rand(r.monthly)],
            ["Left each year", rand(r.yearly)],
          ] as [string, string][],
        }
      );
    },
    empty: "Enter a rent and a purchase price.",
    note: "Before bond payments, repairs, insurance and tax.",
  },
  {
    id: "transfer",
    tab: "Transfer costs",
    title: "What does the transfer cost?",
    intro: "Transfer duty, the attorneys and the deeds office, on top of the purchase price.",
    fields: [
      { key: "price", label: "Purchase price", unit: "R", start: 1500000 },
      { key: "loan", label: "Bond", hint: "Enter 0 if you pay cash", unit: "R", start: 1200000 },
    ] as CalculatorField[],
    compute: (v: Record<string, number>) => {
      const r = transferCosts(v.price, v.loan);
      return (
        r && {
          main: { label: "Costs in total, about", value: rand(r.total) },
          rows: [
            ["Transfer duty", r.duty === 0 ? "None" : rand(r.duty)],
            ["Transfer attorney, with VAT", rand(r.attorney)],
            ["Deeds office", rand(r.office)],
            ...(r.bondCosts > 0 ? [["Registering the bond", rand(r.bondCosts)]] : []),
          ] as [string, string][],
        }
      );
    },
    empty: "Enter a purchase price.",
    note: "Duty and deeds office fees for 2026/27. Attorney fees follow the Law Society guideline: firms set their own, and add small costs such as postage and searches. Ask for a quote.",
  },
];

function subscribe(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}

/* /calculator#yield, for example, opens on that calculator. */
export default function CalculatorHub() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const { id, tab, ...active } = CALCULATORS.find((item) => item.id === hash) ?? CALCULATORS[0];

  return (
    <>
      <nav aria-label="Calculators" className="border-b border-line-strong bg-mist">
        {/* Links such as /calculator#yield scroll to these */}
        {CALCULATORS.map((item) => (
          <span key={item.id} id={item.id} className="block" />
        ))}
        <ul className="wrap grid grid-cols-2 gap-x-6 md:flex md:gap-10">
          {CALCULATORS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={item.id === id ? "true" : undefined}
                className={`flex min-h-[60px] items-center border-b-[3px] font-semibold ${
                  item.id === id ? "border-gold-light text-navy" : "border-transparent text-soft hover:text-navy"
                }`}
              >
                {item.tab}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <section aria-label={tab} className="band bg-white !pt-14">
        <div className="wrap">
          <Calculator key={id} {...active} />
        </div>
      </section>
    </>
  );
}
