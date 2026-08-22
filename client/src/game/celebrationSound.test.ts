import { describe, expect, it } from "vitest";
import { CELEBRATION_CHIME_NOTES } from "./celebrationSound";

describe("Spin Surprise celebration sound", () => {
  it("uses a concise ascending chime sequence", () => {
    expect(CELEBRATION_CHIME_NOTES).toEqual([523.25, 659.25, 783.99]);
    expect(CELEBRATION_CHIME_NOTES.every((note, index) => index === 0 || note > CELEBRATION_CHIME_NOTES[index - 1])).toBe(true);
  });
});
