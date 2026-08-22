# Spin Game Structure

The game will be implemented as a dedicated React route because it is a compact, accessible promotional mini-game embedded within the wider travel website rather than a replacement for the application shell.

| Area | Responsibility |
|---|---|
| `client/src/pages/SpinLottery.tsx` | Route-level presentation, animation state, accessible live status, outcome panel, replay flow, and destination-specific next steps. |
| `client/src/components/SpinLotteryCanvas.tsx` | Babylon-rendered visual wheel, selected-segment glow, and state-aware canvas semantics. |
| `client/src/components/PrizeConfetti.tsx` | Lightweight DOM confetti burst for prize reveals, with a deterministic preview mode for visual verification. |
| `client/src/game/spinLottery.ts` | Framework-independent prize metadata, destination-specific follow-up actions, random selection, and final-angle calculation. |
| `client/src/game/celebrationSound.ts` | User-gesture-safe optional Web Audio chime for prize reveals; no remote audio asset is required. |
| `client/src/game/spinLottery.test.ts` | Game-rule and prize-metadata regression coverage. |
| `server/spin-lottery-route.test.ts` | Route, promotional-safety, accessibility, and follow-up-action regression coverage. |

The wheel uses procedural Babylon geometry rather than external gambling mechanics or a remote randomization service. A result is selected in application state before the wheel transition begins, so game-state ownership remains separate from the rendering layer. Each outcome offers a non-monetary follow-up into the existing guide plus an optional replay control. A prize reveal remounts the confetti burst and plays a concise optional chime only after the visitor has interacted with the page; both motion and sound remain opt-in or preference-aware.
