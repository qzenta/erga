/* The sums behind the calculators. Each table names its source and the day it
   was checked, so that it can be brought up to date. */

/* Prime lending rate, checked 25 Dec 2026 */
export const PRIME = 10.75;

const pay = (loan: number, rate: number, years: number) => {
  const months = years * 12;
  const r = rate / 1200;
  if (r === 0) return loan / months;
  return (loan * r) / (1 - (1 + r) ** -months);
};

export function bond(price: number, deposit: number, rate: number, years: number, extra: number) {
  const loan = price - deposit;
  if (loan <= 0 || rate < 0 || years <= 0) return null;
  const instalment = pay(loan, rate, years);
  const run = (monthly: number) => {
    let owed = loan;
    let interest = 0;
    let months = 0;
    let afterFive = 0;
    while (owed > 0.005 && months < years * 12 + 1) {
      const charge = (owed * rate) / 1200;
      interest += charge;
      owed = Math.max(0, owed + charge - monthly);
      months += 1;
      if (months === 60) afterFive = owed;
    }
    return { interest, months, afterFive };
  };
  const plain = run(instalment);
  const faster = extra > 0 ? run(instalment + extra) : plain;
  return {
    loan,
    instalment,
    interest: faster.interest,
    months: faster.months,
    afterFive: faster.afterFive,
    interestSaved: plain.interest - faster.interest,
    monthsSaved: plain.months - faster.months,
  };
}

/* The lower of 30% of income before tax, which lenders often use as a guide,
   and what is left of the take-home pay. */
export function affordability(gross: number, takeHome: number, costs: number, deposit: number, rate: number, years: number) {
  const instalment = Math.min(gross * 0.3, takeHome - costs);
  if (instalment <= 0 || rate < 0 || years <= 0) return null;
  const loan = instalment / pay(1, rate, years);
  return { instalment, loan, price: loan + deposit };
}

export function rentalYield(rent: number, price: number, rates: number, levy: number, management: number, vacancy: number) {
  if (rent <= 0 || price <= 0) return null;
  const monthly = rent * (1 - vacancy / 100) - rates - levy - management;
  return { gross: (rent * 1200) / price, net: (monthly * 1200) / price, monthly, yearly: monthly * 12 };
}

/* https://www.sars.gov.za/tax-rates/transfer-duty/ from 1 April 2025, unchanged
   for 2026/27. Checked 25 Dec 2026. */
export function transferDuty(price: number) {
  if (price <= 1_210_000) return 0;
  if (price <= 1_663_800) return (price - 1_210_000) * 0.03;
  if (price <= 2_329_300) return 13_614 + (price - 1_663_800) * 0.06;
  if (price <= 2_994_800) return 53_544 + (price - 2_329_300) * 0.08;
  if (price <= 13_310_000) return 106_784 + (price - 2_994_800) * 0.11;
  return 1_241_456 + (price - 13_310_000) * 0.13;
}

/* https://www.deeds.gov.za/fees.php, 2026/27. Checked 25 Dec 2026.
   Bonds use the same table up to R20 million. */
const DEEDS_OFFICE: [number, number][] = [
  [100_000, 50],
  [200_000, 114],
  [300_000, 727],
  [600_000, 956],
  [800_000, 1_346],
  [1_000_000, 1_546],
  [2_000_000, 1_738],
  [4_000_000, 2_408],
  [6_000_000, 2_922],
  [8_000_000, 3_480],
  [10_000_000, 4_068],
  [15_000_000, 4_844],
  [20_000_000, 5_818],
];

export const deedsOffice = (value: number) =>
  DEEDS_OFFICE.find(([limit]) => value <= limit)?.[1] ?? 7_751;

/* The Law Society's guideline from mid 2026, before VAT, as two conveyancers
   publish it. Checked 25 Dec 2026. Firms set their own fees. */
export function conveyancer(value: number) {
  const steps = (from: number, size: number) => Math.ceil((value - from) / size);
  if (value <= 100_000) return 6_875;
  if (value <= 500_000) return 6_875 + steps(100_000, 50_000) * 1_100;
  if (value <= 1_000_000) return 15_675 + steps(500_000, 100_000) * 2_120;
  if (value <= 5_000_000) return 26_275 + steps(1_000_000, 200_000) * 2_120;
  return 68_675 + steps(5_000_000, 1_000_000) * 5_340;
}

const VAT = 1.15;

export function transferCosts(price: number, loan: number) {
  if (price <= 0) return null;
  const duty = transferDuty(price);
  const attorney = conveyancer(price) * VAT;
  const office = deedsOffice(price);
  const bondCosts = loan > 0 ? conveyancer(loan) * VAT + deedsOffice(loan) : 0;
  return { duty, attorney, office, bondCosts, total: duty + attorney + office + bondCosts };
}
