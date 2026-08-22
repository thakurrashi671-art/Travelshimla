export type SpinPrize = {
  title: string;
  description: string;
  accent: string;
  icon: string;
  nextStep: {
    label: string;
    path: string;
    helper: string;
  };
};

export const SPIN_PRIZES: SpinPrize[] = [
  { title: "Travel Tip", description: "Receive a practical Shimla packing tip for your season of travel.", accent: "#d97706", icon: "✦", nextStep: { label: "Read travel tips", path: "/#tips", helper: "Open practical ideas for a smoother mountain trip." } },
  { title: "Photo Story", description: "Discover a scenic viewpoint to add to your travel photo list.", accent: "#b45309", icon: "◈", nextStep: { label: "Explore attractions", path: "/#attractions", helper: "Find a place worth adding to your photo list." } },
  { title: "Local Treat", description: "Explore a Himachali food idea for your itinerary.", accent: "#9f1239", icon: "✹", nextStep: { label: "Plan your itinerary", path: "/#itineraries", helper: "Pair a local flavour with a day in the hills." } },
  { title: "Hotel Perk", description: "Get a curated reminder to compare hotel amenities before booking.", accent: "#166534", icon: "⌂", nextStep: { label: "Compare hotel options", path: "/#quick-booking-hotels", helper: "Review hotel choices when you are ready to plan." } },
  { title: "Scenic Route", description: "Reveal a route idea for your next mountain-drive plan.", accent: "#0369a1", icon: "⌁", nextStep: { label: "View itineraries", path: "/#itineraries", helper: "Use an itinerary as a starting point for your route." } },
  { title: "Bonus Spin", description: "Enjoy another complimentary spin for a new travel inspiration.", accent: "#7c3aed", icon: "↻", nextStep: { label: "Browse attractions", path: "/#attractions", helper: "Keep the inspiration going with a must-visit place." } },
  { title: "Explore More", description: "Choose one new Must-Visit Attraction to add to your shortlist.", accent: "#047857", icon: "⛰", nextStep: { label: "See must-visit places", path: "/#attractions", helper: "Build a shortlist around the experiences that fit your trip." } },
  { title: "Try Again", description: "Take another free spin whenever you want a fresh travel idea.", accent: "#334155", icon: "◎", nextStep: { label: "Plan a Shimla day", path: "/#itineraries", helper: "Use a ready-made plan as a fresh source of ideas." } },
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
