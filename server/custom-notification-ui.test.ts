import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const home = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");
const notificationCenter = readFileSync(resolve(root, "client/src/components/NotificationCenter.tsx"), "utf8");

describe("custom notification center UI", () => {
  it("mounts the notification center globally without duplicating the homepage instance", () => {
    expect(app).toContain('import NotificationCenter from "./components/NotificationCenter";');
    expect(app).toContain("<NotificationCenter />");
    expect(home).not.toContain("<NotificationCenter />");
  });

  it("exposes accessible unread status and a preferences link", () => {
    expect(notificationCenter).toContain("aria-label={`Notifications");
    expect(notificationCenter).toContain('href="/preferences"');
    expect(notificationCenter).toContain("Manage notification preferences");
  });
});
