import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2, Gift, MapPinned, RotateCw, Sparkles, Ticket, Volume2, VolumeX } from "lucide-react";
import { useLocation } from "wouter";
import { SEO } from "@/components/SEO";
import { PrizeConfetti } from "@/components/PrizeConfetti";
import { SpinLotteryCanvas } from "@/components/SpinLotteryCanvas";
import { playPrizeCelebrationSound, prepareCelebrationAudio } from "@/game/celebrationSound";
import { chooseSpinPrize, getFinalSpinRotation, SPIN_PRIZES } from "@/game/spinLottery";

function getDemoPrizeIndex() {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  if (!params.has("demo")) return null;
  const requestedIndex = Number(params.get("demo"));
  return Number.isInteger(requestedIndex) && requestedIndex >= 0 && requestedIndex < SPIN_PRIZES.length ? requestedIndex : 4;
}

function isCelebrationPreview() {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).has("celebrate");
}

export default function SpinLottery() {
  const [, setLocation] = useLocation();
  const [demoPrizeIndex] = useState(getDemoPrizeIndex);
  const [celebrationPreview] = useState(isCelebrationPreview);
  const [rotation, setRotation] = useState(() => demoPrizeIndex === null ? 0 : getFinalSpinRotation(0, demoPrizeIndex));
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(demoPrizeIndex);
  const [spinCount, setSpinCount] = useState(demoPrizeIndex === null ? 0 : 1);
  const [statusMessage, setStatusMessage] = useState(() => demoPrizeIndex === null ? "Ready for a complimentary Shimla travel surprise." : `${SPIN_PRIZES[demoPrizeIndex].title} preview revealed. Choose a next step or spin again for another travel idea.`);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const frameRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
  }, []);

  const handleSpin = () => {
    if (isSpinning) return;
    if (isSoundEnabled) prepareCelebrationAudio();
    const nextIndex = chooseSpinPrize();
    const startRotation = rotation;
    const finalRotation = getFinalSpinRotation(startRotation, nextIndex);
    const startedAt = performance.now();
    const duration = 3600;
    setSelectedIndex(null);
    setIsSpinning(true);
    setStatusMessage("The wheel is spinning. Your complimentary Shimla idea will appear shortly.");

    const animate = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setRotation(startRotation + (finalRotation - startRotation) * eased);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setRotation(finalRotation);
        setSelectedIndex(nextIndex);
        setSpinCount((count) => count + 1);
        if (isSoundEnabled) playPrizeCelebrationSound();
        setStatusMessage(`${SPIN_PRIZES[nextIndex].title} revealed. Choose a next step or spin again for another travel idea.`);
        setIsSpinning(false);
        frameRef.current = null;
      }
    };
    frameRef.current = requestAnimationFrame(animate);
  };

  const selectedPrize = selectedIndex === null ? null : SPIN_PRIZES[selectedIndex];

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#05161b] text-white" style={{ backgroundImage: "linear-gradient(145deg, rgba(5,22,27,0.985), rgba(12,45,51,0.965)), url('/manus-storage/travel-shimla-spin-game-reference_24982bab.jpg')", backgroundSize: "cover", backgroundPosition: "center" }}>
      <SEO title="Spin Surprise | Travel Shimla" description="Play Travel Shimla's complimentary non-monetary spin game for travel inspiration." />
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
          <button type="button" onClick={() => setLocation("/")} className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05161b]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to guide
          </button>
          <p className="hidden text-sm text-white/70 sm:block">Travel Shimla · complimentary inspiration game</p>
        </header>

        <section className="grid min-h-[calc(100vh-104px)] items-center gap-10 py-10 lg:grid-cols-[1.12fr_0.88fr] lg:py-14">
          <div className="order-2 lg:order-1">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-200"><Sparkles className="h-4 w-4" aria-hidden="true" /> Travel Shimla Spin Surprise</p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl font-bold leading-tight sm:text-5xl">Turn the wheel for your next mountain moment.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">A quick, complimentary way to discover fresh Shimla inspiration. Every result is an idea to explore—never a cash prize or booking guarantee.</p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm text-white/80">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2"><Ticket className="h-4 w-4 text-amber-200" aria-hidden="true" /> Free to play · no purchase required</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2"><Gift className="h-4 w-4 text-amber-200" aria-hidden="true" /> Digital travel inspiration only</span>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" onClick={handleSpin} disabled={isSpinning} aria-describedby="spin-instructions" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-amber-300 px-6 py-3 font-bold text-[#142026] transition-transform duration-150 ease-out hover:bg-amber-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#05161b] disabled:cursor-not-allowed disabled:opacity-65">
                <RotateCw className={`h-5 w-5 ${isSpinning ? "animate-spin" : ""}`} aria-hidden="true" /> {isSpinning ? "Spinning…" : spinCount > 0 ? "Spin again" : "Spin the wheel"}
              </button>
              <p id="spin-instructions" className="max-w-xs text-sm leading-relaxed text-white/70">Every spin reveals digital travel inspiration. You can replay whenever you like.</p>
              <button type="button" onClick={() => setIsSoundEnabled((enabled) => !enabled)} aria-pressed={isSoundEnabled} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05161b]">
                {isSoundEnabled ? <Volume2 className="h-4 w-4" aria-hidden="true" /> : <VolumeX className="h-4 w-4" aria-hidden="true" />} Celebration sound {isSoundEnabled ? "on" : "off"}
              </button>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className={`relative mx-auto aspect-square w-full max-w-[520px] rounded-full border-[10px] border-[#c59a4a] bg-[#071d23] p-2 shadow-[0_0_0_1px_rgba(255,255,255,0.25),0_25px_60px_rgba(0,0,0,0.45)] ${isSpinning ? "ring-4 ring-amber-200/35" : ""}`}>
              <div className={`pointer-events-none absolute left-1/2 top-[-21px] z-20 h-0 w-0 -translate-x-1/2 border-x-[20px] border-t-[34px] border-x-transparent border-t-amber-200 drop-shadow-lg ${isSpinning ? "motion-safe:animate-pulse" : ""}`} aria-hidden="true" />
              <div className="h-full w-full overflow-hidden rounded-full"><SpinLotteryCanvas rotation={rotation} selectedIndex={selectedIndex} isSpinning={isSpinning} /></div>
              <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-amber-200 bg-[#12363b] text-center text-xs font-extrabold tracking-[0.15em] text-white shadow-lg">SPIN</div>
            </div>
            <div className="mx-auto mt-5 flex max-w-[520px] items-center justify-between gap-3 text-xs text-white/70" aria-live="polite">
              <span>{isSpinning ? "Wheel in motion" : selectedPrize ? `Result ${spinCount}: ${selectedPrize.title}` : "Ready to reveal an idea"}</span>
              <span>{spinCount === 0 ? "Free play" : `${spinCount} ${spinCount === 1 ? "spin" : "spins"} completed`}</span>
            </div>
            <div className="mx-auto mt-3 grid max-w-[520px] grid-cols-2 gap-2 text-xs sm:grid-cols-4" aria-label="Possible travel inspiration outcomes">
              {SPIN_PRIZES.map((prize, index) => <div key={prize.title} aria-current={selectedIndex === index ? "true" : undefined} className={`rounded border px-2 py-2 text-center transition-colors duration-200 ${selectedIndex === index ? "border-amber-200 bg-amber-200/15 text-amber-100" : "border-white/15 bg-black/15 text-slate-200"}`}><span className="mr-1" aria-hidden="true">{prize.icon}</span>{prize.title}</div>)}
            </div>
          </div>

          <div className="order-3 lg:col-span-2">
            <p className="sr-only" aria-live="polite" aria-atomic="true">{statusMessage}</p>
            {selectedPrize ? (
              <div role="region" aria-labelledby="spin-result-heading" className="relative mx-auto max-w-3xl border border-amber-200/50 bg-[#f5ead4] p-5 text-[#183033] shadow-xl motion-safe:animate-scale-in motion-reduce:animate-none sm:p-6">
                <PrizeConfetti key={spinCount} preview={celebrationPreview} />
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <div><p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8c5e16]"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Your Shimla surprise</p><h2 id="spin-result-heading" className="mt-1 font-serif text-3xl font-bold">{selectedPrize.title}</h2><p className="mt-2 leading-relaxed text-slate-700">{selectedPrize.description}</p><p className="mt-3 text-sm font-medium text-[#355355]">{selectedPrize.nextStep.helper}</p></div>
                  <div className="flex shrink-0 flex-col gap-3 sm:min-w-48"><button type="button" onClick={() => setLocation(selectedPrize.nextStep.path)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#19594d] px-5 py-2 font-semibold text-white transition-colors hover:bg-[#12463c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19594d] focus-visible:ring-offset-2"><MapPinned className="h-4 w-4" aria-hidden="true" /> {selectedPrize.nextStep.label}</button><button type="button" onClick={handleSpin} disabled={isSpinning} className="min-h-11 rounded-md border border-[#19594d]/30 px-5 py-2 font-semibold text-[#19594d] transition-colors hover:bg-[#19594d]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#19594d] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">Spin again</button></div>
                </div>
              </div>
            ) : <p className="text-center text-sm text-slate-300">Your next complimentary spin can reveal a fresh idea for your Shimla itinerary.</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
