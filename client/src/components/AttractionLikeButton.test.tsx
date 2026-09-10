import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AttractionLikeButton } from "./AttractionLikeButton";

afterEach(() => {
  localStorage.clear();
});

describe("AttractionLikeButton", () => {
  it("likes and unlikes an attraction without allowing duplicate likes", () => {
    render(<AttractionLikeButton attractionId="jakhoo" />);
    const button = screen.getByRole("button", { name: "Like attraction" });

    fireEvent.click(button);
    expect(screen.getByRole("button", { name: "Unlike attraction" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("(1)")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Unlike attraction" }));
    expect(screen.getByRole("button", { name: "Like attraction" }).getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText("(0)")).toBeTruthy();
  });

  it("restores the visitor's like state from local storage", () => {
    localStorage.setItem("travel-shimla-liked-attractions", JSON.stringify({ kufri: true }));
    localStorage.setItem("travel-shimla-attraction-like-counts", JSON.stringify({ kufri: 4 }));

    render(<AttractionLikeButton attractionId="kufri" />);

    expect(screen.getByRole("button", { name: "Unlike attraction" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("(4)")).toBeTruthy();
  });
});
