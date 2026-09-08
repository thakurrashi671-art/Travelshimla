import React from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, Info, Loader2, ShieldAlert } from "lucide-react";
import { trpc } from "@/lib/trpc";

type TrailId = "jakhoo" | "hatu-peak" | "charabra-kufri";

const FALLBACK_SOURCES = [
  { label: "Shimla District Administration", url: "https://hpshimla.nic.in/" },
  { label: "Himachal Pradesh PWD", url: "https://hppwd.hp.gov.in/roads" },
  { label: "Himachal Pradesh Forest Department", url: "https://hpforest.gov.in/" },
];

function formatCheckedAt(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

export function TrailConditionNotice({ trailId }: { trailId: TrailId }) {
  const query = trpc.trailConditions.get.useQuery({ trailId }, { staleTime: 10 * 60 * 1000, retry: 1 });

  if (query.isLoading) {
    return (
      <div className="mt-5 rounded-lg border border-slate-200 bg-white/80 p-4" role="status" aria-label="Checking official trail conditions">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Loader2 className="h-4 w-4 animate-spin text-emerald-700" aria-hidden="true" /> Checking official local sources…</div>
        <p className="mt-2 text-xs leading-5 text-slate-600">We are checking district, roads, and forest advisories. Missing data never means that a trail is confirmed open.</p>
      </div>
    );
  }

  const sources = query.data?.sources?.length ? query.data.sources : FALLBACK_SOURCES.map(source => ({ ...source, reachable: false }));
  const checkedAt = formatCheckedAt(query.data?.checkedAt);

  if (query.isError || query.data?.status === "source_unavailable") {
    return (
      <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4" role="alert" aria-label="Official trail condition sources unavailable">
        <div className="flex items-start gap-3"><ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" /><div><p className="font-semibold text-amber-950">Official condition sources are temporarily unavailable</p><p className="mt-1 text-sm leading-5 text-amber-900">No closure status is being inferred. Verify locally before departure using the official sources below and check weather conditions.</p></div></div>
        <SourceLinks sources={sources} />
      </div>
    );
  }

  if (query.data?.status === "notice") {
    return (
      <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4" role="alert" aria-label="Current trail condition notices">
        <div className="flex items-start gap-3"><AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" /><div><p className="font-semibold text-red-950">Current official notices may affect access</p><p className="mt-1 text-sm leading-5 text-red-900">The matching notices below were found in official local sources{checkedAt ? ` at ${checkedAt}` : ""}. Read the original notice before travelling.</p></div></div>
        <div className="mt-3 space-y-2">
          {query.data.notices.map(notice => (
            <a key={`${notice.url}-${notice.title}`} href={notice.url} target="_blank" rel="noreferrer" className="flex items-start justify-between gap-3 rounded-md border border-red-200 bg-white/80 p-3 text-sm text-red-950 underline-offset-2 hover:underline">
              <span><strong className="mr-2">{notice.severity === "closure" ? "Closure / blockage:" : notice.severity === "warning" ? "Weather warning:" : "Advisory:"}</strong>{notice.title}<span className="mt-1 block text-xs text-red-800">{notice.sourceLabel}</span></span><ExternalLink className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-red-900">A notice about an access road can affect the approach without proving that the foot trail itself is closed. Confirm the exact route locally.</p>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-lg border border-sky-200 bg-sky-50 p-4" aria-label="Current trail condition check">
      <div className="flex items-start gap-3"><Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" /><div><p className="font-semibold text-sky-950">No matching closure notice found</p><p className="mt-1 text-sm leading-5 text-sky-900">The official pages checked did not show a matching current trail or access-road notice{checkedAt ? ` as of ${checkedAt}` : ""}. This is not confirmation that the trail is open—verify conditions before departure.</p></div></div>
      <SourceLinks sources={sources} />
    </div>
  );
}

function SourceLinks({ sources }: { sources: Array<{ label: string; url: string; reachable: boolean }> }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
      {sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-slate-700 underline underline-offset-2"><CheckCircle2 className={`h-3.5 w-3.5 ${source.reachable ? "text-emerald-700" : "text-slate-400"}`} aria-hidden="true" />{source.label}<ExternalLink className="h-3 w-3" aria-hidden="true" /></a>)}
    </div>
  );
}
