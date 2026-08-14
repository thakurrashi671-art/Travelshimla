import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { HeroAuthPanel } from "./HeroAuthPanel";
import WhatsAppChatBot from "./WhatsAppChatBot";

afterEach(() => cleanup());

describe("mobile hero and chat clearance", () => {
  it("keeps sign-in controls rendered above dedicated mobile clearance while the launcher stays edge-positioned", () => {
    const { container } = render(
      <>
        <HeroAuthPanel>
          <form>
            <label htmlFor="mobile-email">Email</label>
            <input id="mobile-email" />
            <button type="submit">Sign In</button>
          </form>
        </HeroAuthPanel>
        <WhatsAppChatBot />
      </>,
    );

    expect(screen.getByRole("button", { name: "Sign In" })).toBeTruthy();
    expect(document.getElementById("auth-section")?.className).toContain("pb-20");

    const floatingLauncher = container.querySelector(".fixed.bottom-4.right-4");
    expect(floatingLauncher).toBeTruthy();
    expect(floatingLauncher?.className).toContain("sm:bottom-6");
  });
});
