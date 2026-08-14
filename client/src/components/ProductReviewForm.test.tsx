import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProductReviewForm } from "./ProductReviewForm";

afterEach(cleanup);

describe("ProductReviewForm", () => {
  it("renders compact mobile-friendly inputs, rating controls, and submit action", () => {
    render(
      <ProductReviewForm
        productId="hotel-1"
        productName="Mountain View Hotel"
        productType="hotel"
        onSubmit={vi.fn().mockResolvedValue(undefined)}
      />,
    );

    expect(screen.getByText("Share Your Experience")).toBeTruthy();
    expect(screen.getByRole("radiogroup", { name: "Review rating" }).className).toContain("flex-wrap");
    expect(screen.getByRole("button", { name: "1 star" }).className).toContain("min-h-11");
    expect(screen.getByLabelText("Review Title").className).toContain("min-h-11");
    expect(screen.getByRole("button", { name: "Submit Review" }).className).toContain("min-h-11");
  });

  it("keeps rating selection available from the touch-sized star buttons", () => {
    render(
      <ProductReviewForm
        productId="hotel-1"
        productName="Mountain View Hotel"
        productType="hotel"
        onSubmit={vi.fn().mockResolvedValue(undefined)}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "5 stars" }));

    expect(screen.getByText("Excellent")).toBeTruthy();
  });
});
