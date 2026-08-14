import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import InstallAppButton from "./InstallAppButton";

type PromptEvent = Event & {
  prompt: ReturnType<typeof vi.fn>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const createPromptEvent = (outcome: "accepted" | "dismissed" = "accepted") => {
  const event = new Event("beforeinstallprompt") as PromptEvent;
  event.prompt = vi.fn().mockResolvedValue(undefined);
  event.userChoice = Promise.resolve({ outcome, platform: "web" });
  return event;
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  Object.defineProperty(window.navigator, "userAgent", { configurable: true, value: "jsdom" });
});

describe("InstallAppButton", () => {
  it("stays hidden when neither a native install prompt nor an iOS fallback is available", () => {
    render(<InstallAppButton />);
    expect(screen.queryByRole("button", { name: /install/i })).toBeNull();
  });

  it("opens the browser installation prompt when it becomes available", async () => {
    render(<InstallAppButton />);
    const promptEvent = createPromptEvent();

    await act(async () => {
      window.dispatchEvent(promptEvent);
    });

    fireEvent.click(screen.getByRole("button", { name: /install app/i }));
    expect(promptEvent.prompt).toHaveBeenCalledTimes(1);
    expect(await screen.findByText("Installed")).toBeTruthy();
  });

  it("shows the installed state after the browser reports installation", async () => {
    render(<InstallAppButton />);
    await act(async () => {
      window.dispatchEvent(new Event("appinstalled"));
    });
    expect(await screen.findByText("Installed")).toBeTruthy();
  });

  it("returns to the ready state when the native install prompt is dismissed", async () => {
    render(<InstallAppButton />);
    const promptEvent = createPromptEvent("dismissed");

    await act(async () => {
      window.dispatchEvent(promptEvent);
    });
    fireEvent.click(screen.getByRole("button", { name: /install app/i }));

    expect(promptEvent.prompt).toHaveBeenCalledTimes(1);
    expect(await screen.findByRole("button", { name: /install app/i })).toBeTruthy();
    expect(screen.queryByText("Installed")).toBeNull();
  });

  it("offers manual Add to Home Screen guidance on iOS when no native prompt is available", async () => {
    Object.defineProperty(window.navigator, "userAgent", { configurable: true, value: "iPhone" });
    render(<InstallAppButton />);

    fireEvent.click(await screen.findByRole("button", { name: /install app/i }));
    expect(await screen.findByText(/Add to Home Screen/i)).toBeTruthy();
  });
});
