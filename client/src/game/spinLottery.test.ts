import { describe, expect, it } from "vitest";
import { chooseSpinPrize, getFinalSpinRotation, SPIN_PRIZES } from "./spinLottery";

describe("spin lottery game rules", () => {
  it("selects a valid segment for boundary random values", () => {
    expect(chooseSpinPrize(() => 0)).toBe(0);
    expect(chooseSpinPrize(() => 0.999999)).toBe(SPIN_PRIZES.length - 1);
    expect(chooseSpinPrize(() => 1)).toBe(SPIN_PRIZES.length - 1);
  });

  it("finishes after multiple turns with the selected segment centered at the pointer", () => {
    const prizeIndex = 3;
    const finalRotation = getFinalSpinRotation(47, prizeIndex);
    const segmentAngle = 360 / SPIN_PRIZES.length;
    const positionAtPointer = ((finalRotation + (prizeIndex + 0.5) * segmentAngle) % 360 + 360) % 360;

    expect(finalRotation).toBeGreaterThan(47 + 4 * 360);
    expect(positionAtPointer).toBeCloseTo(0, 8);
  });

  it("provides a destination-specific, non-monetary next step for every outcome", () => {
    for (const prize of SPIN_PRIZES) {
      expect(prize.nextStep.label).not.toHaveLength(0);
      expect(prize.nextStep.helper).not.toHaveLength(0);
      expect(prize.nextStep.path).toMatch(/^\/#(attractions|itineraries|tips|quick-booking-hotels)$/);
    }
  });
});
