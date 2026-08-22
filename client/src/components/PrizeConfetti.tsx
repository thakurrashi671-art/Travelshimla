import type { CSSProperties } from "react";

const CONFETTI_PIECES = [
  { left: 12, drift: -18, delay: 0, color: "#f4c95d" },
  { left: 20, drift: 16, delay: 70, color: "#d85f52" },
  { left: 29, drift: -12, delay: 150, color: "#19594d" },
  { left: 38, drift: 18, delay: 40, color: "#7c3aed" },
  { left: 47, drift: -16, delay: 115, color: "#0f6b8f" },
  { left: 57, drift: 14, delay: 25, color: "#f4c95d" },
  { left: 66, drift: -20, delay: 90, color: "#d85f52" },
  { left: 75, drift: 14, delay: 145, color: "#19594d" },
  { left: 84, drift: -12, delay: 55, color: "#7c3aed" },
  { left: 88, drift: 12, delay: 125, color: "#0f6b8f" },
] as const;

type PrizeConfettiProps = {
  preview?: boolean;
};

export function PrizeConfetti({ preview = false }: PrizeConfettiProps) {
  return (
    <div className="pointer-events-none absolute inset-x-3 -top-7 z-10 h-32 overflow-visible" aria-hidden="true">
      {CONFETTI_PIECES.map((piece, index) => (
        <span
          key={`${piece.left}-${piece.color}`}
          className="spin-confetti-piece"
          style={{
            "--confetti-left": `${piece.left}%`,
            "--confetti-drift": `${piece.drift}px`,
            "--confetti-delay": `${piece.delay}ms`,
            backgroundColor: piece.color,
            top: preview ? `${8 + (index % 3) * 19}px` : undefined,
            opacity: preview ? 0.78 : undefined,
            transform: preview ? `translateX(${piece.drift / 3}px) rotate(${index % 2 === 0 ? 18 : -14}deg)` : undefined,
            animationDelay: preview ? undefined : `${piece.delay}ms`,
            animationName: preview ? "none" : "spin-confetti-fall",
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
