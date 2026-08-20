# Spin Game Structure

The game will be implemented as a dedicated React route because it is a compact, accessible promotional mini-game embedded within the wider travel website rather than a replacement for the application shell.

| Area | Responsibility |
|---|---|
| `client/src/pages/SpinLottery.tsx` | Route-level presentation, rules, spin state, result panel, and restart flow. |
| `client/src/components/SpinLotteryWheel.tsx` | Visual wheel and deterministic spin animation with semantic controls. |
| `client/src/game/spinLottery.ts` | Framework-independent prize configuration and final-angle calculation. |
| `client/src/components/SpinLotteryWheel.test.tsx` | UI interaction and result consistency regression coverage. |

The wheel uses procedural DOM/CSS geometry rather than external gambling mechanics or a remote randomization service. A result is selected in application state before the wheel transition begins, so game-state ownership remains separate from the rendering layer.
