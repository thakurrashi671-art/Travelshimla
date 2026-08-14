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
    expect(panel?.className).toContain("w-full max-w-md");
    expect(panel?.className).toContain("lg:justify-self-end");
    expect(panel?.firstElementChild?.className).toContain("p-4");
    expect(panel?.firstElementChild?.className).toContain("lg:p-8");
  });
});
