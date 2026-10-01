import React, { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { AttractionLikeConfetti } from "./AttractionLikeConfetti";

const LIKED_ATTRACTIONS_KEY = "travel-shimla-liked-attractions";
const ATTRACTION_LIKE_COUNTS_KEY = "travel-shimla-attraction-like-counts";
const CELEBRATED_ATTRACTIONS_KEY = "travel-shimla-celebrated-attractions";
export const ATTRACTION_LIKES_CLEARED_EVENT = "travel-shimla-likes-cleared";
export const ATTRACTION_LIKES_RESTORED_EVENT = "travel-shimla-likes-restored";

type LikeMap = Record<string, boolean>;
type CountMap = Record<string, number>;
export const ATTRACTION_LIKE_CATEGORY_MAP = {
  "christ-church": "Historical",
  jakhoo: "Nature",
  "the-ridge": "Historical",
  kufri: "Adventure",
  narkanda: "Adventure",
  thanadhar: "Nature",
  kinnaur: "Nature",
  "lahaul-spiti": "Nature",
} as const;
export const ATTRACTION_LIKE_CATEGORIES = [
  "Historical",
  "Nature",
  "Adventure",
  "Other",
] as const;
export type AttractionLikeCategory =
  (typeof ATTRACTION_LIKE_CATEGORIES)[number];

export type AttractionLikesSnapshot = {
  likedAttractions: LikeMap;
  likeCounts: CountMap;
  celebratedAttractions: LikeMap;
};
type LikeSnapshot = {
  liked: boolean;
  likeCount: number;
};

function prefersReducedMotion() {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readStorage<T>(key: string, fallback: T): T {
  const storage = getStorage();
  if (!storage) return fallback;

  try {
    const value = storage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function clearStoredAttractionLikes(
  categories?: readonly AttractionLikeCategory[]
): AttractionLikesSnapshot {
  const snapshot = {
    likedAttractions: readLikeMap(),
    likeCounts: readCountMap(),
    celebratedAttractions: readStorage<LikeMap>(CELEBRATED_ATTRACTIONS_KEY, {}),
  };
  const selectedCategories = categories ? new Set(categories) : null;
  const shouldClear = (attractionId: string) => {
    if (!selectedCategories) return true;
    const category =
      ATTRACTION_LIKE_CATEGORY_MAP[
        attractionId as keyof typeof ATTRACTION_LIKE_CATEGORY_MAP
      ] ?? "Other";
    return selectedCategories.has(category);
  };
  const storage = getStorage();
  if (storage) {
    try {
      const likedAttractions = { ...snapshot.likedAttractions };
      const likeCounts = { ...snapshot.likeCounts };
      const celebratedAttractions = { ...snapshot.celebratedAttractions };
      Object.keys({
        ...likedAttractions,
        ...likeCounts,
        ...celebratedAttractions,
      })
        .filter(shouldClear)
        .forEach(attractionId => {
          delete likedAttractions[attractionId];
          delete likeCounts[attractionId];
          delete celebratedAttractions[attractionId];
        });
      const persistMap = (key: string, value: Record<string, unknown>) => {
        if (Object.keys(value).length === 0) storage.removeItem(key);
        else storage.setItem(key, JSON.stringify(value));
      };
      persistMap(LIKED_ATTRACTIONS_KEY, likedAttractions);
      persistMap(ATTRACTION_LIKE_COUNTS_KEY, likeCounts);
      persistMap(CELEBRATED_ATTRACTIONS_KEY, celebratedAttractions);
    } catch {
      // Keep the in-memory controls usable if browser storage is unavailable.
    }
  }
  window.dispatchEvent(new Event(ATTRACTION_LIKES_CLEARED_EVENT));
  return snapshot;
}
export function restoreStoredAttractionLikes(
  snapshot: AttractionLikesSnapshot
) {
  writeStorage(LIKED_ATTRACTIONS_KEY, snapshot.likedAttractions);
  writeStorage(ATTRACTION_LIKE_COUNTS_KEY, snapshot.likeCounts);
  writeStorage(CELEBRATED_ATTRACTIONS_KEY, snapshot.celebratedAttractions);
  window.dispatchEvent(new Event(ATTRACTION_LIKES_RESTORED_EVENT));
}
function writeStorage(key: string, value: unknown) {
  const storage = getStorage();
  if (!storage) return;

  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Local storage can be unavailable in private browsing; the control remains usable for this session.
  }
}

function readLikeMap(): LikeMap {
  const value = readStorage<unknown>(LIKED_ATTRACTIONS_KEY, {});
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value).filter(
      ([key, liked]) => key.length > 0 && liked === true
    )
  );
}

function readCountMap(): CountMap {
  const value = readStorage<unknown>(ATTRACTION_LIKE_COUNTS_KEY, {});
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value)
      .filter(
        ([key, count]) =>
          key.length > 0 && typeof count === "number" && Number.isFinite(count)
      )
      .map(([key, count]) => [key, Math.max(0, Math.floor(count as number))])
  );
}

function readLikeSnapshot(attractionId: string): LikeSnapshot {
  const likedAttractions = readLikeMap();
  const likeCounts = readCountMap();

  return {
    liked: likedAttractions[attractionId] === true,
    likeCount: likeCounts[attractionId] ?? 0,
  };
}

export function AttractionLikeButton({
  attractionId,
}: {
  attractionId: string;
}) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const animationTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const restore = () => {
      const snapshot = readLikeSnapshot(attractionId);
      setLiked(snapshot.liked);
      setLikeCount(snapshot.likeCount);
    };

    restore();

    // Keep open tabs in sync when a visitor changes likes in another tab or window.
    const handleStorage = (event: StorageEvent) => {
      if (event.storageArea && event.storageArea !== getStorage()) return;
      if (
        event.key === null ||
        event.key === LIKED_ATTRACTIONS_KEY ||
        event.key === ATTRACTION_LIKE_COUNTS_KEY
      ) {
        restore();
      }
    };

    const handleLikesCleared = () => restore();
    const handleLikesRestored = () => restore();
    window.addEventListener("storage", handleStorage);
    window.addEventListener(ATTRACTION_LIKES_CLEARED_EVENT, handleLikesCleared);
    window.addEventListener(
      ATTRACTION_LIKES_RESTORED_EVENT,
      handleLikesRestored
    );
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(
        ATTRACTION_LIKES_CLEARED_EVENT,
        handleLikesCleared
      );
      window.removeEventListener(
        ATTRACTION_LIKES_RESTORED_EVENT,
        handleLikesRestored
      );
    };
  }, [attractionId]);

  useEffect(
    () => () => {
      if (animationTimerRef.current !== null)
        window.clearTimeout(animationTimerRef.current);
    },
    []
  );

  const handleToggle = () => {
    const likedAttractions = readLikeMap();
    const likeCounts = readCountMap();
    const nextLiked = !Boolean(likedAttractions[attractionId]);
    const currentCount = likeCounts[attractionId] ?? 0;
    const nextCount = Math.max(0, currentCount + (nextLiked ? 1 : -1));

    if (nextLiked) {
      likedAttractions[attractionId] = true;
    } else {
      delete likedAttractions[attractionId];
    }

    likeCounts[attractionId] = nextCount;
    writeStorage(LIKED_ATTRACTIONS_KEY, likedAttractions);
    writeStorage(ATTRACTION_LIKE_COUNTS_KEY, likeCounts);
    setLiked(nextLiked);
    setLikeCount(nextCount);
    setIsAnimating(true);
    setShowConfetti(false);

    if (animationTimerRef.current !== null)
      window.clearTimeout(animationTimerRef.current);
    animationTimerRef.current = window.setTimeout(() => {
      setIsAnimating(false);
      setShowConfetti(false);
    }, 900);

    const celebratedAttractions = readStorage<LikeMap>(
      CELEBRATED_ATTRACTIONS_KEY,
      {}
    );
    const shouldCelebrate =
      nextLiked &&
      !celebratedAttractions[attractionId] &&
      !prefersReducedMotion();
    if (shouldCelebrate) {
      celebratedAttractions[attractionId] = true;
      writeStorage(CELEBRATED_ATTRACTIONS_KEY, celebratedAttractions);
      setShowConfetti(true);
    }

    toast.success(
      nextLiked
        ? "Added to liked attractions"
        : "Removed from liked attractions"
    );
  };

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Unlike attraction" : "Like attraction"}
      onClick={event => {
        event.stopPropagation();
        handleToggle();
      }}
      className={`relative inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 ${
        liked
          ? "border-rose-600 bg-rose-50 text-rose-700 hover:bg-rose-100"
          : "border-emerald-900/20 bg-white text-emerald-900 hover:bg-emerald-50"
      }`}
    >
      {showConfetti && <AttractionLikeConfetti />}
      <Heart
        className={`h-4 w-4 ${liked ? "fill-current" : ""} ${isAnimating ? "attraction-heart-pop" : ""}`}
        aria-hidden="true"
      />
      <span>{liked ? "Liked" : "Like"}</span>
      <span aria-label={`${likeCount} likes`}>({likeCount})</span>
    </button>
  );
}
