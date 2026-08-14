import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HeroAuthPanel } from "./HeroAuthPanel";

afterEach(cleanup);

describe("HeroAuthPanel", () => {
  it("keeps hero authentication content constrained and desktop-aligned", () => {
    render(<HeroAuthPanel><p>Sign in to continue</p></HeroAuthPanel>);

    expect(screen.getByText("Sign in to continue")).toBeTruthy();
    const panel = document.getElementById("auth-section");
    expect(panel?.className).toContain("max-w-md");
    expect(panel?.className).toContain("pb-20");
    expect(panel?.className).toContain("sm:pb-0");
    expect(panel?.className).toContain("lg:justify-self-end");
    expect(panel?.firstElementChild?.className).toContain("p-4");
    expect(panel?.firstElementChild?.className).toContain("lg:p-8");
  });

  it("does not add a white surface around the signed-in hero state", () => {
    render(<HeroAuthPanel surface={false}><p>Welcome back</p></HeroAuthPanel>);

    const panel = document.getElementById("auth-section");
    expect(panel?.className).toContain("max-w-md");
    expect(panel?.className).toContain("pb-20");
    expect(panel?.className).toContain("sm:pb-0");
    expect(panel?.firstElementChild?.className).toBe("w-full");
    expect(screen.getByText("Welcome back")).toBeTruthy();
  });
});
