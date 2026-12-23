export type ExampleId = "example-a" | "example-b" | "example-c";
export type Example = { id: ExampleId; name: string; tickets: number; months: number; monthly: number; discount: number };
export const examples: Example[] = [
  { id: "example-a", name: "Example A", tickets: 20, months: 20, monthly: 5000, discount: 12000 },
  { id: "example-b", name: "Example B", tickets: 25, months: 25, monthly: 4000, discount: 10000 },
  { id: "example-c", name: "Example C", tickets: 20, months: 20, monthly: 10000, discount: 24000 }
];
export const grossAmount = (e: Example) => e.tickets * e.monthly;
export const netIllustration = (e: Example, discount = e.discount) => grossAmount(e) - discount;
export const alternativeDiscount = (e: Example) => e.discount / 2;
export const money = (value: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
