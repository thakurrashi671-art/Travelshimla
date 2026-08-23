import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import CinematicSlideshow from "./CinematicSlideshow";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("CinematicSlideshow", () => {
  it("renders the uploaded MP4 with a poster and native video controls", () => {
    const { container } = render(<CinematicSlideshow />);
    const video = container.querySelector("video");
    const source = container.querySelector("source");

    expect(video?.getAttribute("poster")).toContain("/manus-storage/01-hero_ff816e1b.png");
    expect(video?.hasAttribute("controls")).toBe(true);
    expect(video?.getAttribute("preload")).toBe("metadata");
    expect(source?.getAttribute("src")).toContain("/manus-storage/travel-shimla-cinematic-slideshow-1080p_4b2f86bc.mp4");
  });

  it("offers labelled play and sound controls without autoplaying the video", () => {
    const { container } = render(<CinematicSlideshow />);
    const video = container.querySelector("video") as HTMLVideoElement;
    const play = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(video, "paused", { configurable: true, get: () => true });
    Object.defineProperty(video, "play", { configurable: true, value: play });

    fireEvent.click(screen.getByRole("button", { name: /play film/i }));
    expect(play).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /sound on/i }));
    expect(video.muted).toBe(true);
    expect(screen.getByRole("button", { name: /sound off/i })).toBeTruthy();
  });
});
