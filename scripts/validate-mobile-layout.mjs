import { chromium } from "playwright";

const baseUrl = "https://3000-i4yd3tda3537ces4vmab1-d007ad94.sg1.manus.computer";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });

try {
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.screenshot({ path: "/home/ubuntu/screenshots/travelshimla-mobile-home.png", fullPage: false });

  const layout = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    heroGridColumns: getComputedStyle(document.querySelector("section .grid") ?? document.body).gridTemplateColumns,
  }));

  if (layout.scrollWidth > layout.clientWidth + 1) {
    throw new Error(`Horizontal overflow detected: ${layout.scrollWidth}px content in ${layout.clientWidth}px viewport`);
  }

  const heroPanel = page.locator("#auth-section");
  if (!(await heroPanel.isVisible())) {
    throw new Error("Homepage authentication panel is not visible on mobile");
  }

  console.log(JSON.stringify({ viewport: "390x844", ...layout, heroPanelVisible: true }, null, 2));
} finally {
  await browser.close();
}
