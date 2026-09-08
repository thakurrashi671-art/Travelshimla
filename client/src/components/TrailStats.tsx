import React from "react";
import { Clock3, Footprints, Mountain, Route } from "lucide-react";
import { Card } from "@/components/ui/card";
import { TrailConditionNotice } from "@/components/TrailConditionNotice";

type TrailStatsProps = {
  trailName: string;
  distance: string;
  elevationGain: string;
  estimatedTime: string;
  routeType: string;
  difficulty: "Easy" | "Moderate" | "Hard" | "Moderate uphill walk";
  notes: string;
  sourceLabel: string;
  sourceUrl: string;
  trailId: "jakhoo" | "hatu-peak" | "charabra-kufri";
};

const difficultyStyles: Record<TrailStatsProps["difficulty"], string> = {
  Easy: "border-emerald-200 bg-emerald-50 text-emerald-800",
  "Moderate uphill walk": "border-amber-200 bg-amber-50 text-amber-800",
  Moderate: "border-amber-200 bg-amber-50 text-amber-800",
  Hard: "border-red-200 bg-red-50 text-red-800",
};

export function TrailStats({
  trailName,
  distance,
  elevationGain,
  estimatedTime,
  routeType,
  difficulty,
  notes,
  sourceLabel,
  sourceUrl,
  trailId,
}: TrailStatsProps) {
  return (
    <section className="py-12" aria-labelledby={`${trailName.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-trail-heading`}>
      <div className="container">
        <Card className="border-emerald-200 bg-emerald-50/50 p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Trail planning</p>
              <h2 id={`${trailName.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-trail-heading`} className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{trailName}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">Use these route figures to plan pace, footwear, water, and time on the trail. Distances and difficulty can vary with the chosen start point, weather, and route conditions.</p>
            </div>
            <span className={`inline-flex w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${difficultyStyles[difficulty]}`}>{difficulty}</span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-lg border border-white/80 bg-white/80 p-3"><Route className="h-4 w-4 text-emerald-700" aria-hidden="true" /><p className="mt-2 text-xs text-slate-600">Distance</p><p className="mt-1 text-sm font-bold text-slate-900">{distance}</p></div>
            <div className="rounded-lg border border-white/80 bg-white/80 p-3"><Mountain className="h-4 w-4 text-emerald-700" aria-hidden="true" /><p className="mt-2 text-xs text-slate-600">Elevation gain</p><p className="mt-1 text-sm font-bold text-slate-900">{elevationGain}</p></div>
            <div className="rounded-lg border border-white/80 bg-white/80 p-3"><Clock3 className="h-4 w-4 text-emerald-700" aria-hidden="true" /><p className="mt-2 text-xs text-slate-600">Estimated time</p><p className="mt-1 text-sm font-bold text-slate-900">{estimatedTime}</p></div>
            <div className="rounded-lg border border-white/80 bg-white/80 p-3"><Footprints className="h-4 w-4 text-emerald-700" aria-hidden="true" /><p className="mt-2 text-xs text-slate-600">Route</p><p className="mt-1 text-sm font-bold text-slate-900">{routeType}</p></div>
            <div className="col-span-2 rounded-lg border border-white/80 bg-white/80 p-3 sm:col-span-1"><p className="text-xs text-slate-600">Trail note</p><p className="mt-1 text-sm font-bold text-slate-900">{notes}</p></div>
          </div>

          <div className="mt-5 flex flex-col gap-2 text-xs leading-5 text-slate-600 sm:flex-row sm:items-start sm:justify-between">
            <p>Verify current conditions before departure, especially after rain, snowfall, or route closures.</p>
            <a className="font-semibold text-emerald-800 underline underline-offset-2" href={sourceUrl} target="_blank" rel="noreferrer">Route source: {sourceLabel}</a>
          </div>
          <TrailConditionNotice trailId={trailId} />
        </Card>
      </div>
    </section>
  );
}
