# v9.0 Android 9 Pie - poster 14 groundwork

Poster: `/downloads/zipui/14.png` (2048x2048). Cropped panels in `/downloads/p14/`:

| panel  | poster rect (x0,y0,x1,y1) | crop size | at 480 wide |
|--------|---------------------------|-----------|-------------|
| lock   | 89, 490, 669, 1720        | 580x1230  | 480x1018    |
| home   | 737, 490, 1316, 1720      | 579x1230  | 480x1018    |
| drawer | 1384, 490, 1964, 1720     | 580x1230  | 480x1018    |

Detected by comparing each column against the poster's own background colour; the three
panels are the only wide runs of change. The rects include the device bezel, so the screen
area inside each still needs measuring before any element is positioned.

Lock screen as cropped: 2:18 in its own status bar, 12:38 clock, "Mon, Pixel 3 | 60F",
three notification cards (Desinacted Notifications, Notification: Sessions,
Notifications: Balloons), lock glyph at the bottom. Its type and card sizes get measured the
same way as Oreo: crop pixel values divided by the panel-to-canvas ratio.

Next steps when this version starts: measure the screen inset inside each panel, sample the
wallpaper, cut the drawer icons from the poster, then build shell -> three panels -> three
interiors, comparing panel by panel at matched width.

## What the next run needs to know first

The poster 14 crops include the phone's frame and side buttons, so the screen inside them is
not a clean rectangle at the crop edge. A brightness threshold does not find it: the poster
background, the bezel and the frame highlight all overlap in value. The working method on
poster 13 was to zoom a panel, pick the screen corners by eye against the rounded corner of
the glass, and confirm by checking that the status bar's own baseline sits where the poster
shows it. Do that here rather than trusting a detector.

Screen content worth measuring once the inset is known: the status bar row (2:18, then the
wifi/signal/battery cluster), the clock block, the date and weather line, the three
notification cards with their icon, header line, title and body, and the lock glyph.
