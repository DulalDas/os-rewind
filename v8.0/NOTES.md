# v8.0 Oreo (poster 13) - build notes

Poster: `/downloads/zipui/13.png`, 2048x2048, title "ANDROID 8.0 OREO (2017)",
labels LOCK SCREEN / HOME SCREEN / APP DRAWER.

## Measured panel rects (poster px, all 513x1061)
- lock   (127, 643, 640, 1704)
- home   (767, 643, 1280, 1704)
- drawer (1405, 643, 1919, 1704)
Screen aspect 513:1061, so the page canvas is 480x993 (not the 480x880 of v6.0).

## Assets cut so far
- `assets/wallpapers/oreo-lock.jpg` - poster lock panel, its status glyphs painted out.
- `assets/wallpapers/oreo-home.jpg` - poster home panel, the status bar band painted out.
  "At a Glance / Monday, Pixel 2 | 87 F" stays baked, it is the poster's own text.
- `assets/icons/*.png` - 35 drawer tiles cut from the poster's own cells, 132x132.

## Drawer grid (480-space, y measured on drawer480)
- column centres x: 62, 152, 244, 337, 429 (pitch ~92)
- row centres y: 175, 335, 450, 580, 705, 830, 955 (extra gap after row 1, where the divider is)
- tile 56px; rows 1-6 carry labels, row 7 is cut off by the poster's own crop

Poster names, duplicates kept as printed:
1. Google, Play Store, App, YouTube, More (dashed circle)
2. Calendar, Seturion, Answer, Chrome, Clock
3. Maps, Shape, Gmail, Calendar, Calculator
4. Drive, Files, Calendar, Store, News
5. YouTube, Fix, Settings, Photos, Browser
6. Play Status, Transfers, Splendor, Vinyl, One Drive
7. Gmail, (bulb), Twitter, Maps, (grid)

## Chrome to build
- White sheet full bleed, "Search apps..." pill (blue magnifier, blue text) at top.
- Teal scroll rail hugging the sheet's right edge.
- Lock: baked clock 12:28, "Monday, Pixel 2 | 62 F", round glyph row
  (alarm, phone, mail-open, mail-with-dot), padlock centre, camera right,
  status glyphs top right only (wifi, triangle, battery), no status clock.
- Home: status bar "1:20" left, glyphs right; 5 icon row + chevron, dock of 5, Google pill.

## Still to do
1. Build the shell (canvas 480x993, poster frame), hotspots for every control.
2. Three signature apps for this release, built from Oreo screenshots with sources named.
3. Comparisons against the poster, panel by panel, then poster 14 (v9.0 Pie).

## Measured control positions (480-space, from the panels)
Drawer: search pill y58-110 inset ~24 each side, magnifier and "Search apps..." in blue
(#1a73e8-ish); divider line at y267; sheet is white full bleed; tiles 56px.
Home: status text band y10-26; "At a Glance" y90-114; "Monday, Pixel 2 | 87 F" y137-158;
icon row y620-680 with labels at y696-710; chevron y745-753; dock y785-844.
Lock: status glyphs y9-26 (top right only); clock 12:28 y199-273; date line y301-323;
round glyph row y371-397; padlock at x231-246 and camera at x431-452 in the bottom band.

## State of the page
`v8.0/index.html` is still the OLD first-pass page (611 lines, commit 3fe3469) and is to be
replaced by the poster-13 build. `assets/` holds the old build's files (nav, notices, status,
preview, icon-192/512) plus the new poster cuts in `assets/icons` and `assets/wallpapers`.
