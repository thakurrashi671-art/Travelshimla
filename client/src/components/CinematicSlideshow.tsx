import React, { useRef, useState } from "react";
import { AlertTriangle, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

const CINEMATIC_VIDEO_URL = "/manus-storage/travel-shimla-cinematic-slideshow-1080p_4b2f86bc.mp4";
const CINEMATIC_POSTER_URL = "/manus-storage/01-hero_ff816e1b.png";

export default function CinematicSlideshow() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        video.muted = isMuted;
        await video.play();
      } catch {
        setHasError(true);
      }
      return;
    }

    video.pause();
  };

  const toggleMuted = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section id="cinematic-slideshow" className="bg-[#09282e] py-12 text-white sm:py-16 lg:py-20">
      <div className="container">
        <div className="mb-7 flex flex-col gap-3 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-200">Travel Shimla on film</p>
            <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">A cinematic journey through the hills</h2>
            <p id="cinematic-slideshow-description" className="mt-3 text-base leading-relaxed text-white/75 sm:text-lg">
              Watch the Himalayan light, heritage, and highland views unfold with a cinematic score.
            </p>
          </div>
          <p className="text-sm text-white/60">34-second 1080p film · Sound available on play</p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
          <div className="relative aspect-video">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              poster={CINEMATIC_POSTER_URL}
              preload="metadata"
              playsInline
              controls
              aria-describedby="cinematic-slideshow-description"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => setHasError(true)}
            >
              <source src={CINEMATIC_VIDEO_URL} type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>

            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-4 pb-4 pt-14 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-6">
              <div className="max-w-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber-200">Cinematic slideshow</p>
                <p className="mt-1 text-sm text-white/80 sm:text-base">Eight moments across Shimla, with a gentle score and motion-rich transitions.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" onClick={togglePlayback} className="min-h-10 bg-amber-300 text-slate-950 hover:bg-amber-200">
                  {isPlaying ? <Pause className="mr-1.5 h-4 w-4" aria-hidden="true" /> : <Play className="mr-1.5 h-4 w-4" aria-hidden="true" />}
                  {isPlaying ? "Pause film" : "Play film"}
                </Button>
                <Button type="button" size="sm" variant="outline" onClick={toggleMuted} className="min-h-10 border-white/40 bg-black/30 text-white hover:bg-white/15 hover:text-white">
                  {isMuted ? <VolumeX className="mr-1.5 h-4 w-4" aria-hidden="true" /> : <Volume2 className="mr-1.5 h-4 w-4" aria-hidden="true" />}
                  {isMuted ? "Sound off" : "Sound on"}
                </Button>
              </div>
            </div>
          </div>
          {hasError && (
            <div className="flex items-start gap-2 border-t border-amber-200/25 bg-amber-100 px-4 py-3 text-sm text-amber-950" role="status">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>The cinematic film could not load in this browser. Please try the native controls or refresh the page.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
