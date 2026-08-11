import { describe, expect, it } from "vitest";
import { parseMetadataIds } from "./_core/stripeWebhook";

describe("Stripe booking metadata parsing", () => {
  it("returns numeric booking IDs from session metadata", () => {
    expect(parseMetadataIds("12,34,56")).toEqual([12, 34, 56]);
  });

  it("ignores malformed, zero, and negative booking identifiers", () => {
    expect(parseMetadataIds("12,invalid,0,-4,34")).toEqual([12, 34]);
  });

  it("returns an empty array when no booking metadata is present", () => {
    expect(parseMetadataIds()).toEqual([]);
    expect(parseMetadataIds("")).toEqual([]);
  });
});
