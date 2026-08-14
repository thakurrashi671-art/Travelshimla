import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const refetch = vi.fn();

vi.mock("@/_core/hooks/useAuth", () => ({
  useAuth: () => ({ user: { id: 1 }, isAuthenticated: true }),
}));

vi.mock("@/lib/trpc", () => ({
  trpc: {
    cart: {
      getItems: {
        useQuery: () => ({
          data: [
            {
              id: 101,
              productId: 5,
              quantity: 2,
              product: { name: "Handwoven Himachali Wool Stole", price: 249900, image: undefined },
            },
          ],
          isLoading: false,
          refetch,
        }),
      },
      updateItem: { useMutation: () => ({ mutate: vi.fn(), isPending: false }) },
      removeItem: { useMutation: () => ({ mutate: vi.fn(), isPending: false }) },
      clear: { useMutation: () => ({ mutate: vi.fn(), isPending: false }) },
    },
  },
}));

import { ShoppingCart } from "./ShoppingCart";

afterEach(() => {
  cleanup();
  refetch.mockReset();
});

describe("ShoppingCart", () => {
  it("renders a mobile-first item grid with touch-friendly quantity controls", () => {
    render(<ShoppingCart />);

    expect(screen.getByText("Handwoven Himachali Wool Stole")).toBeTruthy();
    expect(screen.getByText("Handwoven Himachali Wool Stole").closest("div")?.parentElement?.className).toContain("grid-cols-1");
    expect(screen.getAllByRole("button").find((button) => button.querySelector("svg"))?.className).toContain("min-h-10");
  });

  it("keeps the cart summary actions available in the compact summary panel", () => {
    render(<ShoppingCart />);

    expect(screen.getByRole("button", { name: "Proceed to Checkout" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Clear Cart" })).toBeTruthy();
    expect(screen.getByText("Total").closest("div")?.parentElement?.parentElement?.className).toContain("p-4");
  });
});
