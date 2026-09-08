import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";

export type TrailConditionStatus = "notice" | "no_current_notice" | "source_unavailable";

type TrailDefinition = {
  id: string;
  label: string;
  routeKeywords: string[];
};

type ConditionSource = {
  id: string;
  label: string;
  url: string;
  trailIds: string[];
};

export type TrailConditionNotice = {
  title: string;
  url: string;
  sourceLabel: string;
  severity: "closure" | "warning" | "advisory";
};

export type TrailConditionResult = {
  trailId: string;
  status: TrailConditionStatus;
  checkedAt: string;
  notices: TrailConditionNotice[];
  sources: Array<{ label: string; url: string; reachable: boolean }>;
};

export const TRAIL_DEFINITIONS: TrailDefinition[] = [
  {
    id: "jakhoo",
    label: "Jakhoo Temple uphill walk",
    routeKeywords: ["jakhoo", "jakhu", "the ridge", "shimla"],
  },
  {
    id: "hatu-peak",
    label: "Hatu Peak Top",
    routeKeywords: ["hatu peak", "hatu", "narkanda", "shimla", "nh-5", "nh 5", "hindustan-tibet"],
  },
  {
    id: "charabra-kufri",
    label: "Charabra–Kufri loop",
    routeKeywords: ["charabra", "kufri", "shimla", "nh-5", "nh 5", "hindustan-tibet"],
  },
];

export const CONDITION_SOURCES: ConditionSource[] = [
  {
    id: "shimla-district",
    label: "Shimla District Administration",
    url: "https://hpshimla.nic.in/",
    trailIds: ["jakhoo", "hatu-peak", "charabra-kufri"],
  },
  {
    id: "hp-pwd-roads",
    label: "Himachal Pradesh Public Works Department",
    url: "https://hppwd.hp.gov.in/roads",
    trailIds: ["jakhoo", "hatu-peak", "charabra-kufri"],
  },
  {
    id: "hp-forest",
    label: "Himachal Pradesh Forest Department",
    url: "https://hpforest.gov.in/",
    trailIds: ["jakhoo", "hatu-peak", "charabra-kufri"],
  },
];

const ALERT_TERMS = [
  "closed",
  "closure",
  "blocked",
  "blockage",
  "landslide",
  "avalanche",
  "advisory",
  "traffic",
  "slippery",
  "snowfall",
  "restricted",
  "road status",
  "weather warning",
];

const CACHE_TTL_MS = 10 * 60 * 1000;
const cache = new Map<string, { expiresAt: number; result: TrailConditionResult }>();

function decodeHtml(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
}

function getSeverity(title: string): TrailConditionNotice["severity"] {
  const value = normalize(title);
  if (/(closed|closure|blocked|blockage|restricted|landslide|avalanche)/.test(value)) return "closure";
  if (/(snowfall|slippery|weather warning)/.test(value)) return "warning";
  return "advisory";
}

export function extractConditionNotices(html: string, trail: TrailDefinition, source: ConditionSource): TrailConditionNotice[] {
  const notices: TrailConditionNotice[] = [];
  const anchorPattern = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;

  while ((match = anchorPattern.exec(html)) !== null) {
    const title = decodeHtml(match[2]);
    const normalizedTitle = normalize(title);
    if (title.length < 12) continue;

    const genericAccessKeywords = new Set(["shimla", "nh-5", "nh 5", "hindustan-tibet"]);
    const primaryRouteKeywords = trail.routeKeywords.filter(keyword => !genericAccessKeywords.has(keyword));
    const routeMatch = primaryRouteKeywords.some(keyword => normalizedTitle.includes(normalize(keyword)));
    const alertMatch = ALERT_TERMS.some(term => normalizedTitle.includes(normalize(term)));
    if (!routeMatch || !alertMatch) continue;

    let url: string;
    try {
      const resolved = new URL(match[1], source.url);
      const sourceOrigin = new URL(source.url).origin;
      if (resolved.origin !== sourceOrigin) continue;
      url = resolved.toString();
    } catch {
      continue;
    }

    if (notices.some(notice => notice.url === url && notice.title === title)) continue;
    notices.push({ title, url, sourceLabel: source.label, severity: getSeverity(title) });
  }

  return notices.slice(0, 5);
}

async function fetchSource(source: ConditionSource) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4_000);
  try {
    const response = await fetch(source.url, {
      signal: controller.signal,
      headers: { "user-agent": "TravelShimla trail-condition checker/1.0" },
    });
    if (!response.ok) return { source, reachable: false, html: "" };
    return { source, reachable: true, html: await response.text() };
  } catch {
    return { source, reachable: false, html: "" };
  } finally {
    clearTimeout(timeout);
  }
}

export async function getTrailConditionNotices(trailId: string): Promise<TrailConditionResult> {
  const cached = cache.get(trailId);
  if (cached && cached.expiresAt > Date.now()) return cached.result;

  const trail = TRAIL_DEFINITIONS.find(item => item.id === trailId);
  if (!trail) throw new Error("Unknown trail");
  const sources = CONDITION_SOURCES.filter(source => source.trailIds.includes(trailId));
  const fetched = await Promise.all(sources.map(fetchSource));
  const notices = fetched.flatMap(item => item.reachable ? extractConditionNotices(item.html, trail, item.source) : []);
  const checkedAt = new Date().toISOString();
  const result: TrailConditionResult = {
    trailId,
    status: notices.length > 0 ? "notice" : fetched.some(item => item.reachable) ? "no_current_notice" : "source_unavailable",
    checkedAt,
    notices,
    sources: fetched.map(item => ({ label: item.source.label, url: item.source.url, reachable: item.reachable })),
  };

  cache.set(trailId, { expiresAt: Date.now() + CACHE_TTL_MS, result });
  return result;
}

export function clearTrailConditionCache() {
  cache.clear();
}

export const trailConditionsRouter = router({
  get: publicProcedure
    .input(z.object({ trailId: z.enum(["jakhoo", "hatu-peak", "charabra-kufri"]) }))
    .query(({ input }) => getTrailConditionNotices(input.trailId)),
});
