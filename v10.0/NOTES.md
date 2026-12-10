# v10.0 - Android 10 (2019), poster 15

## How the screen box was measured (do not re-derive by eye)
Scanned the 2048px poster (`zipui/15.png`) pixel by pixel rather than reading it off:

- screen top: **y = 606**. At x=300 the lock panel sits at luminance 16-25 down to y=605 and drops to
  0-1 at 606, a hard edge; panel 3's wallpaper does the same at 606 (17 -> 34 in one row).
  The earlier reading of 543 was the top bezel, which is what showed as a "notch band".
- screen bottom: **y = 1622** (1623 is back to bezel).
- left edges: **139 / 776 / 1412**, from the lock panel's black wallpaper (139..635) and the drawer
  sheet edge (1412), with frame highlight centres at 387.5 / 1024 / 1660.5, i.e. 636.5 apart.
- so each screen is **497 x 1017**, ratio **2.046**.

A real Pixel 4 is 1080x2280 = 2.111. The poster draws a squatter screen. The poster is the
authority: forcing the device ratio would stretch every drawn element about 3% and stop the page
matching the thing it reproduces. Confirmed with Main on 10 Dec.

## Canvas
**480 x 982**, factor F = 480/497 = 0.9658. The size lives in one place, `:root{--cw;--ch}` in
index.html; `fit()` measures `#cv.offsetWidth/offsetHeight`, so a new version only changes those two
numbers. Nothing in the file hardcodes 480x968 or 480x1078 any more.

## Pieces
- wallpapers cut from the poster at the rect above (lock 0.84/255 mean diff, home 1.66/255).
- `assets/ten-home/` 9 icons cut from the poster, placed at the poster's own coordinates.
- `assets/ten-drawer/` status strip, whole search pill, 5 recommendation icons, 25 grid tiles, nav pill.
  The drawer is rebuilt live (ten-apps.js), not a screenshot: tile columns at poster x
  33.25 + 92.75i, rows at 379 + 132j, tile 60px, labels white at 16px.
- The poster's invented names are kept exactly as drawn: Asi Maps, Springs, Sounds, Messon, Banano,
  Clocks, Sone, Play Voider, Christibaer, All Sports, Play Slot, St Neonts, Google D...

## Chrome on app screens
This release has no three-button bar. `#navb` is hidden on v10 and the gesture pill cut from the
poster (assets/ten-drawer/navpill.png, poster x 195..301, y 1004..1007) sits at the bottom centre;
tapping it goes home, so the escape hatch is the pill itself rather than faked navigation.
The status bar for app screens goes in with each interior's own chrome: the shared app library
already draws its own status bar, so a second overlay would double it.

## Drawer scroll indicator
Cut from the poster at x 488..496, y 144..216 (assets/ten-drawer/rail.png), placed flush right.
