import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const streamlinedCheckout = readFileSync(
  resolve(process.cwd(), "client/src/pages/StreamlinedCheckout.tsx"),
  "utf8"
);
const phonePeCheckout = readFileSync(
  resolve(process.cwd(), "client/src/pages/PhonePeCheckoutPage.tsx"),
  "utf8"
);

const suppliedQrPath =
  "/manus-storage/qr_image_1792596238316_775c59df.png";
const suppliedUpiId = "rashithakur3010@sbi";

describe("supplied SBI payment QR wiring", () => {
  it("uses the supplied QR and matching UPI identity in the active streamlined checkout", () => {
    expect(streamlinedCheckout).toContain(`src="${suppliedQrPath}"`);
    expect(streamlinedCheckout).toContain(`id: "${suppliedUpiId}"`);
    expect(streamlinedCheckout).toContain("Scan to pay with any UPI app");
  });

  it("keeps the legacy PhonePe checkout synchronized with the supplied QR", () => {
    expect(phonePeCheckout).toContain(`src="${suppliedQrPath}"`);
    expect(phonePeCheckout).toContain(suppliedUpiId);
    expect(phonePeCheckout).toContain("SBI UPI QR Code - Rashi Thakur");
  });
});
