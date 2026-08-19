# Google Maps Location Validation

## Kufri coordinate correction

The Kufri destination action now uses **31.097858, 77.267815**. The official Shimla District tourism page provides a Google Maps direction link with these coordinates and identifies the destination as Kufri-Shimla, a hill station in Shimla district.[^official-kufri]

The shared homepage attraction coordinates, Kufri JSON-LD metadata, and its external Google Maps action use the same coordinate pair. Regression coverage asserts this consistency alongside the eight requested attraction-page actions.

## Embedded map rendering

On 19 August 2026, the Narkanda detail route rendered the new embedded interactive map after the Maps script initialized. The page displayed map controls, the Narkanda marker, and the companion **Open in Google Maps** destination link for `31.5225, 77.6245`.

[^official-kufri]: [Kufri-Shimla — District Shimla, Government of Himachal Pradesh](https://hpshimla.nic.in/tourist-place/kufri-shimla/)
