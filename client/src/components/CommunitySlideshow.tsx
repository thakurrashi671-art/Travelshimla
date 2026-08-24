import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Heart, Images, Pause, Play } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';

export function CommunitySlideshow() {
  const { data: images = [], isLoading, isError } = trpc.gallery.getApproved.useQuery({ limit: 8, offset: 0 });
  const utils = trpc.useUtils();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [likedImageIds, setLikedImageIds] = useState<Set<number>>(() => new Set());
  const [engagementByImage, setEngagementByImage] = useState<Record<number, { likes: number; views: number }>>({});
  const viewedImageIds = useRef<Set<number>>(new Set());
  const likeMutation = trpc.gallery.like.useMutation();
  const viewMutation = trpc.gallery.recordView.useMutation();

  const imageCount = images.length;
  const activeImage = imageCount > 0 ? images[activeIndex % imageCount] : undefined;

  useEffect(() => {
    if (!activeImage || viewedImageIds.current.has(activeImage.id)) return;
    viewedImageIds.current.add(activeImage.id);
    viewMutation.mutate({ imageId: activeImage.id }, {
      onSuccess: engagement => {
        if (engagement) setEngagementByImage(current => ({ ...current, [activeImage.id]: engagement }));
        void utils.gallery.getApproved.invalidate();
      },
    });
  }, [activeImage?.id]);

  useEffect(() => {
    const prefersReducedMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || imageCount < 2 || prefersReducedMotion) return;
    const timer = window.setInterval(() => setActiveIndex(current => (current + 1) % imageCount), 5500);
    return () => window.clearInterval(timer);
  }, [imageCount, isPaused]);

  const showPrevious = () => setActiveIndex(current => (current - 1 + imageCount) % imageCount);
  const showNext = () => setActiveIndex(current => (current + 1) % imageCount);
  const currentEngagement = activeImage ? engagementByImage[activeImage.id] ?? { likes: activeImage.likes, views: activeImage.views } : null;

  const likeActiveImage = () => {
    if (!activeImage || likedImageIds.has(activeImage.id) || likeMutation.isPending) return;
    const imageId = activeImage.id;
    setLikedImageIds(current => new Set(current).add(imageId));
    setEngagementByImage(current => ({ ...current, [imageId]: { likes: (current[imageId]?.likes ?? activeImage.likes) + 1, views: current[imageId]?.views ?? activeImage.views } }));
    likeMutation.mutate({ imageId }, {
      onSuccess: engagement => {
        if (engagement) setEngagementByImage(current => ({ ...current, [imageId]: engagement }));
        void utils.gallery.getApproved.invalidate();
      },
      onError: () => {
        setLikedImageIds(current => {
          const next = new Set(current);
          next.delete(imageId);
          return next;
        });
        setEngagementByImage(current => ({ ...current, [imageId]: currentEngagement ?? { likes: activeImage.likes, views: activeImage.views } }));
      },
    });
  };

  return (
    <section aria-labelledby="community-slideshow-heading" className="overflow-hidden rounded-2xl bg-[#09282e] text-white">
      <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">From the community</p>
          <h2 id="community-slideshow-heading" className="mt-1 font-serif text-2xl font-bold sm:text-3xl">Shimla through your lens</h2>
        </div>
        <p className="text-sm text-white/70">Approved community photos appear here.</p>
      </div>

      {isLoading ? (
        <div className="flex min-h-72 items-center justify-center border-t border-white/10 px-5 text-sm text-white/70" role="status">Loading community moments…</div>
      ) : isError ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-3 border-t border-white/10 px-5 text-center">
          <Images className="h-8 w-8 text-amber-200" aria-hidden="true" />
          <p className="font-medium">Community photos are temporarily unavailable.</p>
          <p className="max-w-md text-sm text-white/70">Please refresh the gallery shortly to see newly approved travel moments.</p>
        </div>
      ) : !activeImage ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-3 border-t border-white/10 px-5 text-center">
          <Images className="h-8 w-8 text-amber-200" aria-hidden="true" />
          <p className="font-medium">The community slideshow is ready for its first approved photo.</p>
          <p className="max-w-md text-sm text-white/70">Share a Shimla moment below; contributions are reviewed before being featured.</p>
        </div>
      ) : (
        <div className="relative aspect-[16/10] min-h-72 overflow-hidden border-t border-white/10 sm:aspect-video">
          <img key={activeImage.id} src={activeImage.imageUrl} alt={activeImage.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-7 sm:pb-7">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">Community photograph</p>
              <h3 className="mt-1 font-serif text-2xl font-bold">{activeImage.title}</h3>
              {activeImage.location && <p className="mt-1 text-sm text-white/80">{activeImage.location}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="button" size="sm" variant="outline" onClick={likeActiveImage} disabled={likedImageIds.has(activeImage.id) || likeMutation.isPending} aria-label={likedImageIds.has(activeImage.id) ? `Liked ${activeImage.title}` : `Like ${activeImage.title}`} aria-pressed={likedImageIds.has(activeImage.id)} className="border-white/50 bg-black/25 text-white hover:bg-white/20 hover:text-white"><Heart className={`mr-1.5 h-4 w-4 ${likedImageIds.has(activeImage.id) ? 'fill-current' : ''}`} />{currentEngagement?.likes ?? 0}</Button>
              <Button type="button" size="icon" variant="outline" onClick={showPrevious} aria-label="Show previous community photo" className="border-white/50 bg-black/25 text-white hover:bg-white/20 hover:text-white"><ChevronLeft className="h-4 w-4" /></Button>
              <Button type="button" size="sm" variant="outline" onClick={() => setIsPaused(paused => !paused)} className="border-white/50 bg-black/25 text-white hover:bg-white/20 hover:text-white">{isPaused ? <Play className="mr-1.5 h-4 w-4" /> : <Pause className="mr-1.5 h-4 w-4" />}{isPaused ? 'Resume' : 'Pause'}</Button>
              <Button type="button" size="icon" variant="outline" onClick={showNext} aria-label="Show next community photo" className="border-white/50 bg-black/25 text-white hover:bg-white/20 hover:text-white"><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
          <div className="absolute right-5 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white"><span>{activeIndex % imageCount + 1} / {imageCount}</span><span aria-hidden="true">•</span><span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" aria-hidden="true" />{currentEngagement?.views ?? 0} views</span></div>
        </div>
      )}
    </section>
  );
}
