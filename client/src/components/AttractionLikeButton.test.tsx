import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { toast } from "sonner";
import { AttractionLikeButton } from "./AttractionLikeButton";

vi.mock("sonner", () => ({ toast: { success: vi.fn() } }));

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.clearAllMocks();
});

function setReducedMotion(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: vi.fn().mockReturnValue({ matches }),
  });
}

describe("AttractionLikeButton", () => {
  it("likes and unlikes an attraction without allowing duplicate likes", () => {
    render(<AttractionLikeButton attractionId="jakhoo" />);
    const button = screen.getByRole("button", { name: "Like attraction" });
    fireEvent.click(button);
    expect(
      screen
        .getByRole("button", { name: "Unlike attraction" })
        .getAttribute("aria-pressed")
    ).toBe("true");
    expect(
      screen
        .getByRole("button", { name: "Unlike attraction" })
        .querySelector("svg")?.className.baseVal
    ).toContain("attraction-heart-pop");
    expect(toast.success).toHaveBeenCalledWith("Added to liked attractions");
    expect(screen.getByText("(1)")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Unlike attraction" }));
    expect(
      screen
        .getByRole("button", { name: "Like attraction" })
        .getAttribute("aria-pressed")
    ).toBe("false");
    expect(toast.success).toHaveBeenCalledWith(
      "Removed from liked attractions"
    );
    expect(screen.getByText("(0)")).toBeTruthy();
  });

  it("celebrates only the first like and suppresses repeat-like confetti", () => {
    setReducedMotion(false);
    render(<AttractionLikeButton attractionId="kufri" />);
    const button = screen.getByRole("button", { name: "Like attraction" });
    fireEvent.click(button);
    expect(
      screen
        .getByRole("button", { name: "Unlike attraction" })
        .querySelector(".attraction-like-confetti")
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Unlike attraction" }));
    fireEvent.click(screen.getByRole("button", { name: "Like attraction" }));
    expect(
      screen
        .queryByRole("button", { name: "Unlike attraction" })
        ?.querySelector(".attraction-like-confetti")
    ).toBeNull();
  });

  it("does not render confetti when reduced motion is preferred", () => {
    setReducedMotion(true);
    render(<AttractionLikeButton attractionId="jakhoo" />);
    fireEvent.click(screen.getByRole("button", { name: "Like attraction" }));
    expect(
      screen
        .getByRole("button", { name: "Unlike attraction" })
        .querySelector(".attraction-like-confetti")
    ).toBeNull();
  });

  it("restores the visitor's like state from local storage", () => {
    localStorage.setItem(
      "travel-shimla-liked-attractions",
      JSON.stringify({ kufri: true })
    );
    localStorage.setItem(
      "travel-shimla-attraction-like-counts",
      JSON.stringify({ kufri: 4 })
    );
    render(<AttractionLikeButton attractionId="kufri" />);
    expect(
      screen
        .getByRole("button", { name: "Unlike attraction" })
        .getAttribute("aria-pressed")
    ).toBe("true");
    expect(screen.getByText("(4)")).toBeTruthy();
  });

  it("recovers safely from malformed or non-finite stored values", () => {
    localStorage.setItem("travel-shimla-liked-attractions", "not-json");
    localStorage.setItem(
      "travel-shimla-attraction-like-counts",
      JSON.stringify({ kufri: "4", jakhoo: -3, ridge: 2.8 })
    );
    render(<AttractionLikeButton attractionId="kufri" />);
    expect(
      screen
        .getByRole("button", { name: "Like attraction" })
        .getAttribute("aria-pressed")
    ).toBe("false");
    expect(screen.getByText("(0)")).toBeTruthy();
  });

  it("restores changes made in another browser tab through the storage event", async () => {
    render(<AttractionLikeButton attractionId="ridge" />);
    expect(
      screen.getByRole("button", { name: "Like attraction" })
    ).toBeTruthy();

    localStorage.setItem(
      "travel-shimla-liked-attractions",
      JSON.stringify({ ridge: true })
    );
    localStorage.setItem(
      "travel-shimla-attraction-like-counts",
      JSON.stringify({ ridge: 7 })
    );
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: "travel-shimla-attraction-like-counts",
        newValue: JSON.stringify({ ridge: 7 }),
        storageArea: localStorage,
      })
    );

    await waitFor(() => {
      expect(
        screen
          .getByRole("button", { name: "Unlike attraction" })
          .getAttribute("aria-pressed")
      ).toBe("true");
      expect(screen.getByText("(7)")).toBeTruthy();
    });
  });
});
