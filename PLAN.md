# Game Plan: Travel Shimla Spin Surprise

## Main Build

Create a dedicated `/spin-lottery` route for a **free-to-play, non-monetary promotional spin game**. Players use a single circular wheel to reveal travel inspiration such as a local experience, itinerary idea, scenic route, or bonus exploration prompt. The game will not accept money, award cash, or claim a real-world prize.

- **Assets needed:** One generated 16:9 visual reference establishing the Himalayan-twilight, brass-pointer, apple-red, and pine-green game treatment. The live game will use procedural wheel geometry with the reference as its design guide.
- **Verify:**
  - The Spin control transitions from idle to spinning to a readable result state without accepting duplicate clicks.
  - The resulting wheel segment and result panel agree.
  - The game is responsive and keyboard accessible, with no overflow at mobile widths.
  - The page states that play is free, with no purchase, cash value, or wagering.
- The game can be replayed and links visitors back to the travel guide.
- `?demo` provides a deterministic Scenic Route result (or `?demo=<index>` for a named segment) for screenshot verification of the post-spin state.
- The 390px critical-flow audit covers the deterministic post-spin state and its result heading.
- `?demo=<index>&celebrate` keeps the confetti burst visible for deterministic result-state visual verification.
  - No browser console errors occur during a spin.
  - The route’s composition follows the generated reference: dark Himalayan backdrop, centered wheel, fixed pointer, and travel-ticket result panel.

## Risk Tasks

### 1. Spin outcome synchronization

- **Why isolated:** The wheel animation must stop with the chosen outcome precisely beneath the fixed pointer, including across browser refresh rates.
- **Approach:** Select one result before animation, calculate a deterministic final angle for that segment, lock input during the transition, and resolve the result panel only at the animation completion event.
- **Verify:** Each completed spin highlights the same segment named in the result panel, and attempts to spin during the transition are ignored.
