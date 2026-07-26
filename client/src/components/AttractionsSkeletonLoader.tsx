/**
 * AttractionsSkeletonLoader Component
 * Displays animated skeleton loaders for attractions list
 * Improves perceived performance during data fetching
 */
export default function AttractionsSkeletonLoader() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-lg border border-border animate-pulse"
        >
          {/* Image Skeleton */}
          <div className="relative h-64 overflow-hidden bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" />

          {/* Content Skeleton */}
          <div className="p-6 space-y-4">
            {/* Title Skeleton */}
            <div className="space-y-2">
              <div className="h-6 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded animate-shimmer w-3/4" />
              <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded animate-shimmer w-full" />
              <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded animate-shimmer w-5/6" />
            </div>

            {/* Info Row Skeleton */}
            <div className="flex gap-4 pt-2">
              <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded animate-shimmer w-1/3" />
              <div className="h-4 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded animate-shimmer w-1/3" />
            </div>

            {/* Button Skeleton */}
            <div className="pt-2">
              <div className="h-10 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 rounded-lg animate-shimmer w-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// CSS for shimmer animation (add to global styles or use Tailwind)
// The shimmer animation creates a wave effect across the skeleton
const shimmerStyles = `
  @keyframes shimmer {
    0% {
      background-position: -1000px 0;
    }
    100% {
      background-position: 1000px 0;
    }
  }

  .animate-shimmer {
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
  }
`;
