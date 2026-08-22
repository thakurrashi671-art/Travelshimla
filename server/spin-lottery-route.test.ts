import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

describe("spin-lottery route", () => {
  it("registers a dedicated game route and homepage entry", () => {
    const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
    const home = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");
    expect(app).toContain('path={"/spin-lottery"}');
    expect(home).toContain("Play Spin Surprise");
    expect(home).toContain("setLocation('/spin-lottery')");
  });

  it("states the game is free and does not present cash or purchase-based rewards", () => {
    const page = readFileSync(resolve(root, "client/src/pages/SpinLottery.tsx"), "utf8");
    expect(page).toContain("Free to play · no purchase required");
    expect(page).toContain("never a cash prize or booking guarantee");
    expect(page).toContain("Digital travel inspiration only");
  });

  it("provides accessible spin status, replay, and outcome-specific next-step controls", () => {
    const page = readFileSync(resolve(root, "client/src/pages/SpinLottery.tsx"), "utf8");
    const canvas = readFileSync(resolve(root, "client/src/components/SpinLotteryCanvas.tsx"), "utf8");
    expect(page).toContain('aria-live="polite"');
    expect(page).toContain('id="spin-instructions"');
    expect(page).toContain("Spin again");
    expect(page).toContain("selectedPrize.nextStep.label");
    expect(page).toContain("getDemoPrizeIndex");
    expect(page).toContain('params.has("demo")');
    expect(canvas).toContain('role="img"');
    expect(canvas).toContain("isSpinning");
  });
});
