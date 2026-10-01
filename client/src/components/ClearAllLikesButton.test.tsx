import React from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { toast } from "sonner";
import { AttractionLikeButton } from "./AttractionLikeButton";
import { ClearAllLikesButton } from "./ClearAllLikesButton";

vi.mock("sonner", () => ({ toast: { success: vi.fn() } }));

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.clearAllMocks();
});

describe("ClearAllLikesButton", () => {
  it("requires confirmation before clearing saved likes", () => {
    localStorage.setItem(
      "travel-shimla-liked-attractions",
      JSON.stringify({ kufri: true })
    );
    localStorage.setItem(
      "travel-shimla-attraction-like-counts",
      JSON.stringify({ kufri: 3 })
    );

    render(<ClearAllLikesButton />);
    fireEvent.click(screen.getByRole("button", { name: "Clear all likes" }));

    expect(screen.getByRole("alertdialog")).toBeTruthy();
    expect(localStorage.getItem("travel-shimla-liked-attractions")).toBe(
      JSON.stringify({ kufri: true })
    );
  });

  it("keeps saved likes when the visitor cancels", () => {
    localStorage.setItem(
      "travel-shimla-liked-attractions",
      JSON.stringify({ kufri: true })
    );
    render(<ClearAllLikesButton />);
    fireEvent.click(screen.getByRole("button", { name: "Clear all likes" }));
    fireEvent.click(
      within(screen.getByRole("alertdialog")).getByRole("button", {
        name: "Keep my likes",
      })
    );

    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(localStorage.getItem("travel-shimla-liked-attractions")).toBe(
      JSON.stringify({ kufri: true })
    );
  });

  it("clears all like data and restores rendered like buttons", async () => {
    localStorage.setItem(
      "travel-shimla-liked-attractions",
      JSON.stringify({ kufri: true })
    );
    localStorage.setItem(
      "travel-shimla-attraction-like-counts",
      JSON.stringify({ kufri: 3 })
    );
    localStorage.setItem(
      "travel-shimla-celebrated-attractions",
      JSON.stringify({ kufri: true })
    );

    render(
      <>
        <AttractionLikeButton attractionId="kufri" />
        <ClearAllLikesButton />
      </>
    );
    expect(
      screen.getByRole("button", { name: "Unlike attraction" })
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Clear all likes" }));
    fireEvent.click(
      within(screen.getByRole("alertdialog")).getByRole("button", {
        name: "Clear all likes",
      })
    );

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Like attraction" })
      ).toBeTruthy();
      expect(screen.getByText("(0)")).toBeTruthy();
    });
    expect(localStorage.getItem("travel-shimla-liked-attractions")).toBeNull();
    expect(
      localStorage.getItem("travel-shimla-attraction-like-counts")
    ).toBeNull();
    expect(
      localStorage.getItem("travel-shimla-celebrated-attractions")
    ).toBeNull();
    expect(toast.success).toHaveBeenCalledWith("Cleared all liked attractions");
  });
});
