import { spawn } from "node:child_process";

const port = 9234;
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
      const pageTarget = (await response.json()).find((target) => target.type === "page");
      if (pageTarget?.webSocketDebuggerUrl) return pageTarget.webSocketDebuggerUrl;
    } catch {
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
  await send("Page.navigate", {
    url: "https://3000-i4yd3tda3537ces4vmab1-d007ad94.sg1.manus.computer",
  });
  await sleep(1800);

  const expression = `(() => {
    const rect = (element) => element ? element.getBoundingClientRect().toJSON() : null;
    const email = document.querySelector('input[type="email"]');
    const phone = document.querySelector('input[type="tel"]');
    const signIn = [...document.querySelectorAll('button')].find((button) => button.textContent?.trim() === 'Sign In');
    const chat = document.querySelector('.fixed.bottom-4.right-4');
    const controls = [
      { name: 'email', rect: rect(email) },
      { name: 'phone', rect: rect(phone) },
      { name: 'signIn', rect: rect(signIn) },
    ];
    const chatRect = rect(chat);
    const overlaps = controls.filter(({ rect }) => rect && chatRect && !(rect.right <= chatRect.left || rect.left >= chatRect.right || rect.bottom <= chatRect.top || rect.top >= chatRect.bottom)).map(({ name }) => name);
    return JSON.stringify({
      viewport: { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight },
      scrollWidth: document.documentElement.scrollWidth,
      controls,
      chatRect,
      overlaps,
    });
  })()`;
  const result = await send("Runtime.evaluate", { expression, returnByValue: true });
  const layout = JSON.parse(result.result.value);

  if (layout.scrollWidth > layout.viewport.width + 1) {
    throw new Error(`Horizontal overflow at mobile width: ${layout.scrollWidth}px > ${layout.viewport.width}px`);
  }
  if (layout.controls.some(({ rect }) => !rect) || !layout.chatRect) {
    throw new Error("Missing signed-out authentication control or chat launcher in mobile homepage composition");
  }
  if (layout.overlaps.length) {
    throw new Error(`Mobile chat launcher overlaps homepage controls: ${layout.overlaps.join(", ")}`);
  }

  console.log(JSON.stringify(layout, null, 2));
  socket.close();
} finally {
  chromium.kill("SIGTERM");
}
