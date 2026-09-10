import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";

const LIKED_ATTRACTIONS_KEY = "travel-shimla-liked-attractions";
const ATTRACTION_LIKE_COUNTS_KEY = "travel-shimla-attraction-like-counts";

type LikeMap = Record<string, boolean>;
type CountMap = Record<string, number>;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Local storage can be unavailable in private browsing; the control remains usable for this session.
  }
}

export function AttractionLikeButton({ attractionId }: { attractionId: string }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const likedAttractions = readStorage<LikeMap>(LIKED_ATTRACTIONS_KEY, {});
    const likeCounts = readStorage<CountMap>(ATTRACTION_LIKE_COUNTS_KEY, {});
    setLiked(Boolean(likedAttractions[attractionId]));
    setLikeCount(Math.max(0, Number(likeCounts[attractionId]) || 0));
  }, [attractionId]);

  const handleToggle = () => {
    const likedAttractions = readStorage<LikeMap>(LIKED_ATTRACTIONS_KEY, {});
    const likeCounts = readStorage<CountMap>(ATTRACTION_LIKE_COUNTS_KEY, {});
    const nextLiked = !Boolean(likedAttractions[attractionId]);
    const nextCount = Math.max(0, Number(likeCounts[attractionId]) || 0) + (nextLiked ? 1 : -1);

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
    window.setTimeout(() => setIsAnimating(false), 450);
    toast.success(nextLiked ? "Added to liked attractions" : "Removed from liked attractions");
  };

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? "Unlike attraction" : "Like attraction"}
      onClick={(event) => {
        event.stopPropagation();
        handleToggle();
      }}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 ${
        liked
          ? "border-rose-600 bg-rose-50 text-rose-700 hover:bg-rose-100"
          : "border-emerald-900/20 bg-white text-emerald-900 hover:bg-emerald-50"
      }`}
    >
      <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""} ${isAnimating ? "attraction-heart-pop" : ""}`} aria-hidden="true" />
      <span>{liked ? "Liked" : "Like"}</span>
      <span aria-label={`${likeCount} likes`}>({likeCount})</span>
    </button>
  );
}
