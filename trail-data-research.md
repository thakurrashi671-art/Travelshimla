# Verified trail data for attraction detail pages

Use only explicitly sourced route figures; do not invent elevation gain for trails without a source.

## Jakhoo Temple / Jakhu Hill
- Source: District Administration Shimla, Government of Himachal Pradesh: https://hpshimla.nic.in/tourist-place/jakhoo-temple/
- The page states Jakhoo Hill is 2,438 m and describes a 2 km uphill walk from The Ridge taking approximately 30–45 minutes. It does not provide a measured elevation-gain figure. UI should show elevation 2,438 m, route length 2 km, estimated time 30–45 minutes, and difficulty “Moderate uphill walk” as an editorial difficulty label based on the stated uphill route—not as an official rating. Clearly label the gain as “Elevation gain: Not published” if no ascent figure is available.

## Hatu Peak Top / Narkanda
- Source: AllTrails: https://www.alltrails.com/trail/india/himachal-pradesh/hatu-peak-top
- Page states 7.2 km length, 390 m elevation gain, 2.5–3 hr estimated time, out-and-back, and Moderate difficulty. It describes a steep climb and recommends completing the trail on foot.

## Charabra–Kufri
- Source: AllTrails: https://www.alltrails.com/trail/india/himachal-pradesh/charabra-kulfri
- Page states 6.9 mi length, 1,981 ft elevation gain, loop, and Hard difficulty. Converted values: approximately 11.1 km and 604 m elevation gain. The page flags the route as exploratory, with scramble/unmarked terrain, and includes user reports of overgrowth and poor passability; UI should include a route-condition caveat and link to the source.

## Implementation rule
- Add a compact Trail statistics section to attraction detail pages with route length, elevation gain, estimated time, route type, and difficulty. Include a source link and “verify current trail conditions” notice. For pages without verified route figures, render “Not published” rather than fabricated values.

References:
1. https://hpshimla.nic.in/tourist-place/jakhoo-temple/
2. https://www.alltrails.com/trail/india/himachal-pradesh/hatu-peak-top
3. https://www.alltrails.com/trail/india/himachal-pradesh/charabra-kulfri
