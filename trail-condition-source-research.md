# Trail-condition source research

## Verified source pathways

1. **Shimla District Administration** — https://hpshimla.nic.in/
   - The official district site exposes current notices and announcements, but the homepage content observed on 2026-09-08 did not expose a dedicated machine-readable trail-condition or route-closure feed.
   - Use it as an authoritative source link for district advisories and as a human-verification fallback, not as a claim that a specific trail is open or closed unless a matching notice is found.

2. **Himachal Pradesh Public Works Department** — https://hppwd.hp.gov.in/sh-and-mdrs
   - The official PWD page identifies state highways and major district roads, including the Narkanda Road in Shimla district, but the page did not return usable live-status content in browser extraction.
   - Use the PWD source link for road-access verification and avoid fabricating live closure status from a static road listing.

## Product decision

Implement a conservative notice panel that distinguishes:
- **Verified notice**: a current source item explicitly matching a trail or access route.
- **No current notice found**: not evidence that the trail is open; prompt the visitor to verify before departure.
- **Source unavailable**: preserve the page and provide official source links.

The site should never show an “Open” or “Closed” claim based only on missing data. A request-time server fetch with short React Query caching is preferable to a scheduled job for this initial feature, because public official pages lack a stable feed and the UI needs a safe, current lookup when a visitor opens a trail page.
