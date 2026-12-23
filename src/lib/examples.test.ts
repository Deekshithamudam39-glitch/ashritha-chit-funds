import { describe, expect, it } from "vitest";
import { examples, grossAmount, netIllustration, alternativeDiscount } from "./examples";
describe("illustrative example calculations", () => {
  it("calculates gross values from tickets multiplied by monthly contribution", () => {
    expect(examples.map(grossAmount)).toEqual([100000, 100000, 200000]);
  });
  it("calculates net illustration as gross minus discount", () => {
    expect(examples.map((example) => netIllustration(example))).toEqual([88000, 90000, 176000]);
  });
  it("uses half the original discount for the alternative", () => {
    expect(examples.map(alternativeDiscount)).toEqual([6000, 5000, 12000]);
  });
});