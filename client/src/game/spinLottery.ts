export type SpinPrize = {
  title: string;
  description: string;
  accent: string;
  icon: string;
};

export const SPIN_PRIZES: SpinPrize[] = [
  { title: "Travel Tip", description: "Receive a practical Shimla packing tip for your season of travel.", accent: "#d97706", icon: "✦" },
  { title: "Photo Story", description: "Discover a scenic viewpoint to add to your travel photo list.", accent: "#b45309", icon: "◈" },
  { title: "Local Treat", description: "Explore a Himachali food idea for your itinerary.", accent: "#9f1239", icon: "✹" },
  { title: "Hotel Perk", description: "Get a curated reminder to compare hotel amenities before booking.", accent: "#166534", icon: "⌂" },
  { title: "Scenic Route", description: "Reveal a route idea for your next mountain-drive plan.", accent: "#0369a1", icon: "⌁" },
  { title: "Bonus Spin", description: "Enjoy another complimentary spin for a new travel inspiration.", accent: "#7c3aed", icon: "↻" },
  { title: "Explore More", description: "Choose one new Must-Visit Attraction to add to your shortlist.", accent: "#047857", icon: "⛰" },
  { title: "Try Again", description: "Take another free spin whenever you want a fresh travel idea.", accent: "#334155", icon: "◎" },
];

export function chooseSpinPrize(random = Math.random) {
  return Math.min(SPIN_PRIZES.length - 1, Math.floor(random() * SPIN_PRIZES.length));
}

export function getFinalSpinRotation(currentRotation: number, prizeIndex: number) {
  const segmentAngle = 360 / SPIN_PRIZES.length;
  const normalizedRotation = ((currentRotation % 360) + 360) % 360;
  const segmentCenter = (prizeIndex + 0.5) * segmentAngle;
  const pointerAdjustment = (360 - ((normalizedRotation + segmentCenter) % 360)) % 360;
  return currentRotation + 5 * 360 + pointerAdjustment;
}
