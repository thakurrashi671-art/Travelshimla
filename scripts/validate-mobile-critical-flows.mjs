import { spawn } from "node:child_process";

const port = 9235;
const baseUrl = process.env.MANUS_TEST_BASE_URL ?? "http://localhost:3000";
const chromium = spawn("/usr/bin/chromium", [
  "--headless",
  "--no-sandbox",
  `--remote-debugging-port=${port}`,
  "about:blank",
]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getPageDebuggerUrl() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const page = (await response.json()).find((target) => target.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      // Chromium is still starting.
    }
    await sleep(100);
  }
  throw new Error("Chromium page debugging target did not start");
}

try {
  const socket = new WebSocket(await getPageDebuggerUrl());
  const pending = new Map();
  let requestId = 0;
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++requestId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });

  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      message.error ? reject(new Error(message.error.message)) : resolve(message.result);
    }
  });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });

  const flows = [
    { name: "weather homepage", path: "/", selectors: ["#weather-city-search"] },
    { name: "cart", path: "/cart", selectors: ["h1"] },
    { name: "checkout", path: "/checkout", selectors: ["h1"] },
    { name: "booking dashboard", path: "/bookings" },
    { name: "itinerary details", path: "/itinerary/3-day-classic" },
    { name: "adventure itinerary details", path: "/itinerary/5-day-adventure" },
    { name: "heritage itinerary details", path: "/itinerary/7-day-heritage" },
    { name: "products", path: "/products" },
    { name: "product detail", path: "/product/mobile-audit" },
    { name: "orders", path: "/orders" },
    { name: "order detail", path: "/order/mobile-audit" },
    { name: "attraction reviews", path: "/reviews" },
    { name: "product reviews", path: "/product/mobile-audit/reviews" },
    { name: "hotel reviews", path: "/hotel/mobile-audit/reviews" },
    { name: "spin surprise", path: "/spin-lottery?demo=3", selectors: ["#spin-result-heading"] },
    { name: "Christ Church details", path: "/attraction/christ-church" },
    { name: "Jakhoo Temple details", path: "/attraction/jakhoo-temple" },
    { name: "The Ridge details", path: "/attraction/the-ridge" },
    { name: "Kufri details", path: "/attraction/kufri" },
    { name: "Narkanda details", path: "/attraction/narkanda" },
    { name: "Kinnaur details", path: "/attraction/kinnaur" },
    { name: "Lahaul Spiti details", path: "/attraction/lahaul-spiti" },
    { name: "Chajohli Bhutti details", path: "/attraction/chajohli-bhutti" },
  ];
  const results = [];
  for (const flow of flows) {
    await send("Page.navigate", { url: `${baseUrl}${flow.path}` });
    await sleep(1600);
    const measurement = await send("Runtime.evaluate", {
      expression: `(() => {
        const width = document.documentElement.clientWidth;
        const visibleTextAndControls = [...document.querySelectorAll('button, input, textarea, select, h1, h2, h3, p')]
          .filter((element) => {
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
          });
        const outOfBounds = visibleTextAndControls
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            const horizontalScrollContainer = element.parentElement?.closest('[class*="overflow-x-auto"]');
            return !horizontalScrollContainer && (rect.left < -1 || rect.right > width + 1);
          })
          .slice(0, 5)
          .map((element) => ({ tag: element.tagName.toLowerCase(), text: element.textContent?.trim().slice(0, 60) || element.getAttribute('aria-label') || element.getAttribute('placeholder') }));
        const overflowingElements = [...document.querySelectorAll('*')]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            const horizontalScrollContainer = element.closest('[class*="overflow-x-auto"]');
            return !horizontalScrollContainer && style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && (rect.left < -1 || rect.right > width + 1);
          })
          .slice(0, 8)
          .map((element) => ({ tag: element.tagName.toLowerCase(), id: element.id || undefined, className: typeof element.className === 'string' ? element.className.slice(0, 120) : undefined, left: Math.round(element.getBoundingClientRect().left), right: Math.round(element.getBoundingClientRect().right) }));
        const requiredSelectors = ${JSON.stringify(flow.selectors ?? [])};
        const missingTargets = requiredSelectors.filter((selector) => !document.querySelector(selector));
        const targetOutOfBounds = requiredSelectors.flatMap((selector) => [...document.querySelectorAll(selector)])
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            return rect.left < -1 || rect.right > width + 1;
          })
          .map((element) => ({ selector: element.id ? '#' + element.id : element.tagName.toLowerCase() }));
        return JSON.stringify({ width, scrollWidth: document.documentElement.scrollWidth, title: document.title, outOfBounds, overflowingElements, missingTargets, targetOutOfBounds });
      })()`,
      returnByValue: true,
    });
    const layout = JSON.parse(measurement.result.value);
    if (layout.scrollWidth > layout.width + 1) {
      throw new Error(`Horizontal overflow in ${flow.name}: ${layout.scrollWidth}px > ${layout.width}px. ${JSON.stringify(layout.overflowingElements)}`);
    }
    if (layout.outOfBounds.length) {
      throw new Error(`Visible content falls outside the 390px viewport in ${flow.name}: ${JSON.stringify(layout.outOfBounds)}`);
    }
    if (layout.missingTargets.length || layout.targetOutOfBounds.length) {
      throw new Error(`Required mobile targets failed in ${flow.name}: ${JSON.stringify({ missingTargets: layout.missingTargets, targetOutOfBounds: layout.targetOutOfBounds })}`);
    }
    results.push({ ...flow, ...layout });
  }

  const screenProfiles = [
    { name: "compact mobile", width: 320, height: 740, mobile: true },
    { name: "standard mobile", width: 390, height: 844, mobile: true },
    { name: "tablet portrait", width: 768, height: 1024, mobile: false },
    { name: "laptop", width: 1024, height: 768, mobile: false },
    { name: "desktop", width: 1440, height: 900, mobile: false },
    { name: "wide desktop", width: 1920, height: 1080, mobile: false },
  ];
  const representativeRoutes = [
    { name: "homepage", path: "/" },
    { name: "spin surprise", path: "/spin-lottery?demo=3&celebrate" },
    { name: "itinerary details", path: "/itinerary/3-day-classic" },
    { name: "Kinnaur details", path: "/attraction/kinnaur" },
    { name: "attraction reviews", path: "/reviews" },
    { name: "cart", path: "/cart" },
  ];

  for (const profile of screenProfiles) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: profile.width,
      height: profile.height,
      deviceScaleFactor: 1,
      mobile: profile.mobile,
    });

    for (const route of representativeRoutes) {
      await send("Page.navigate", { url: `${baseUrl}${route.path}` });
      await sleep(650);
      const measurement = await send("Runtime.evaluate", {
        expression: `(() => {
          const width = document.documentElement.clientWidth;
          const visibleElements = [...document.querySelectorAll('button, input, textarea, select, h1, h2, h3, p, img')]
            .filter((element) => {
              const style = getComputedStyle(element);
              const rect = element.getBoundingClientRect();
              return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
            });
          const outOfBounds = visibleElements
            .filter((element) => {
              const rect = element.getBoundingClientRect();
              const horizontalScrollContainer = element.parentElement?.closest('[class*="overflow-x-auto"]');
              return !horizontalScrollContainer && (rect.left < -1 || rect.right > width + 1);
            })
            .slice(0, 5)
            .map((element) => ({ tag: element.tagName.toLowerCase(), text: element.textContent?.trim().slice(0, 60) || element.getAttribute('alt') || element.getAttribute('aria-label') }));
          return JSON.stringify({ width, scrollWidth: document.documentElement.scrollWidth, outOfBounds });
        })()`,
        returnByValue: true,
      });
      const layout = JSON.parse(measurement.result.value);
      if (layout.scrollWidth > layout.width + 1 || layout.outOfBounds.length) {
        throw new Error(`Responsive layout failure for ${route.name} at ${profile.name} (${profile.width}px): ${JSON.stringify(layout)}`);
      }
      results.push({ profile: profile.name, ...route, ...layout });
    }
  }

  console.log(JSON.stringify(results, null, 2));
  socket.close();
} finally {
  chromium.kill("SIGTERM");
}
