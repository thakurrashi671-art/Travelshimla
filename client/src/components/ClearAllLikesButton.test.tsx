import React from "react";
import {
  act,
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
  vi.useRealTimers();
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
        name: "Clear selected categories",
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
    expect(toast.success).toHaveBeenCalledWith(
      "Cleared likes in Historical, Nature, Adventure, Other"
    );
  });
  it("restores the cleared preferences when Undo is selected", async () => {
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
    fireEvent.click(screen.getByRole("button", { name: "Clear all likes" }));
    fireEvent.click(
      within(screen.getByRole("alertdialog")).getByRole("button", {
        name: "Clear selected categories",
      })
    );

    expect(screen.getByRole("status")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Unlike attraction" })
      ).toBeTruthy();
      expect(screen.getByText("(3)")).toBeTruthy();
      expect(screen.queryByRole("status")).toBeNull();
    });
    expect(localStorage.getItem("travel-shimla-liked-attractions")).toBe(
      JSON.stringify({ kufri: true })
    );
    expect(toast.success).toHaveBeenCalledWith("Restored liked attractions");
  });

  it("automatically removes the undo banner after the recovery window expires", () => {
    vi.useFakeTimers();
    render(<ClearAllLikesButton />);
    fireEvent.click(screen.getByRole("button", { name: "Clear all likes" }));
    fireEvent.click(
      within(screen.getByRole("alertdialog")).getByRole("button", {
        name: "Clear selected categories",
      })
    );
    expect(screen.getByRole("status")).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(8000);
    });

    expect(screen.queryByRole("status")).toBeNull();
  });

  it("allows visitors to dismiss the undo banner without restoring likes", () => {
    render(<ClearAllLikesButton />);
    fireEvent.click(screen.getByRole("button", { name: "Clear all likes" }));
    fireEvent.click(
      within(screen.getByRole("alertdialog")).getByRole("button", {
        name: "Clear selected categories",
      })
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Dismiss undo notification" })
    );

    expect(screen.queryByRole("status")).toBeNull();
    expect(localStorage.getItem("travel-shimla-liked-attractions")).toBeNull();
  });
  it("clears only the selected category and keeps other category likes", async () => {
    localStorage.setItem(
      "travel-shimla-liked-attractions",
      JSON.stringify({ kufri: true, jakhoo: true })
    );
    localStorage.setItem(
      "travel-shimla-attraction-like-counts",
      JSON.stringify({ kufri: 2, jakhoo: 5 })
    );
    render(
      <>
        <AttractionLikeButton attractionId="kufri" />
        <AttractionLikeButton attractionId="jakhoo" />
        <ClearAllLikesButton />
      </>
    );
    fireEvent.click(screen.getByRole("button", { name: "Clear all likes" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Historical" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Adventure" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Other" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Clear selected categories" })
    );

    await waitFor(() => {
      expect(
        screen.getAllByRole("button", { name: "Like attraction" })
      ).toHaveLength(1);
    });
    const savedLikes = JSON.parse(
      localStorage.getItem("travel-shimla-liked-attractions") || "{}"
    );
    const savedCounts = JSON.parse(
      localStorage.getItem("travel-shimla-attraction-like-counts") || "{}"
    );
    expect(savedLikes).toEqual({ kufri: true });
    expect(savedCounts).toEqual({ kufri: 2 });
  });
});
