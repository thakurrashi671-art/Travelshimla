import React from "react";
import type { CSSProperties } from "react";

const PIECES = [
  { left: 12, drift: -18, delay: 0, color: "#f4c95d" },
  { left: 28, drift: 12, delay: 45, color: "#d85f52" },
  { left: 44, drift: -9, delay: 85, color: "#19594d" },
  { left: 60, drift: 15, delay: 25, color: "#7c3aed" },
  { left: 76, drift: -14, delay: 70, color: "#0f6b8f" },
  { left: 88, drift: 9, delay: 110, color: "#f4c95d" },
] as const;

export function AttractionLikeConfetti() {
  return (
    <span className="attraction-like-confetti" aria-hidden="true">
      {PIECES.map((piece, index) => (
        <span
          key={`${piece.left}-${piece.delay}`}
          className="attraction-like-confetti-piece"
          style={{
            "--attraction-confetti-left": `${piece.left}%`,
            "--attraction-confetti-drift": `${piece.drift}px`,
            "--attraction-confetti-delay": `${piece.delay}ms`,
            backgroundColor: piece.color,
            transform: `translateX(${piece.drift / 3}px) rotate(${index % 2 === 0 ? 16 : -12}deg)`,
          } as CSSProperties}
        />
      ))}
    </span>
  );
}
